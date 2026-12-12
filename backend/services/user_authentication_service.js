// Video Tutorial (how to add Google OAuth2 Login in Node.js): https://youtu.be/X4mtsWfhNzw?si=VRHUXrapa47kgxKm
// GoogleStrategy Official Documentation: https://www.passportjs.org/packages/passport-google-oauth20/
// OAuth Passport.js Tutorial + GoogleStrategy Set-up: https://youtu.be/9x66l93iEW0?si=Ok5ZIwDNczR6ih7a

const express = require("express");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const fs = require("fs").promises;
const path = require("path");
const { getOrCreateUser } = require("./user_service");

require("dotenv").config();

const router = express.Router(); // Create router for express
const DATA_FILE = path.join(__dirname, "..", "data", "data.json");

// Configure Google OAuth Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);

        const existingCount = (db.users || []).length;
        getOrCreateUser(db, profile.id); // Custom function

        // Only write to data file if a brand-new user record was added
        if (db.users.length > existingCount) {
          await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
        }

        return done(null, profile);
      }

      catch (error) {
        return done(error, null);
      }
    }
  )
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

// Triggered when user clicks Vue button (<a href="http://localhost:3000/auth/google"> on login page)
// Redirects user to Google's official login and consent screen.
router.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google redirects here after sign-in => sends user back to Vue on port 8080
router.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:8080/login",
  }),
  (req, res) => {
    res.redirect("http://localhost:8080/dashboard");
  }
);

// Lets Vue ask Express who is currently logged in
router.get("/api/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ authenticated: false, user: null });
  }
  res.json({
    authenticated: true,
    user: req.user,
  });
});

// Clears the session and sends user back to Vue login
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("http://localhost:8080/login");
  });
});

module.exports = router;