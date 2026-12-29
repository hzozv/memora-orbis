// Cors Explaination: https://youtu.be/4KHiSt0oLJ0?si=zEtqKWQlpeQLU5bt
// Cors Official Documentation: https://expressjs.com/en/resources/middleware/cors/
// Express Official Documentation: https://expressjs.com/en/5x/api/
// Express-Session Official Documentation: https://github.com/expressjs/session
// Passport Official Documentation: https://www.passportjs.org/docs/

require("dotenv").config(); // Reads .dotenv file

const express = require("express"); // Backend Web Framework
const cors = require("cors"); // Communicate between frontend and backend
const session = require("express-session"); // Lets backend remember a user acorss multiple HTTP requests
const passport = require("passport"); // Authentication middleware that verifies a user when they log in

const app = express(); // Create express instance

// Allow Vue (port 8080) to send/receive session cookies
app.use(
  cors({
    origin: "http://localhost:8080",
    credentials: true,
  }),
);

app.use(express.json({ limit: "50kb" })); // Auto parse incoming requests

// Session & Passport middleware (must come BEFORE routes)
app.use(
  session({
    secret: process.env.SESSION_SECRET, // Read from .env, prevents tampering
    resave: false, // Prevents Express from re-saving the session to memory on every single request if nothing in the session changed
    saveUninitialized: false, // Prevents express from creating empty session cookies for visitors who haven't logged in yet
  }),
);

// Sets up Passport on every incoming request
// Adds helper methods like req.isAuthenticated() and req.logout()
app.use(passport.initialize());

// Connects Passport to express-session
// Passport automatically deserializes the user and populates req.user if valid session cookie arrives
app.use(passport.session());

// Services / Routes
const authRoutes = require("./services/user_authentication_service.js");
const taskRoutes = require("./services/task_service.js");
const streakRoutes = require("./services/streak_service.js");
const progressionRoutes = require("./services/progression_service.js");
const settingsRoutes = require("./services/settings_service.js");

// Mounts all routes onto the root path (/)
app.use("/", authRoutes);
app.use("/", taskRoutes);
app.use("/", streakRoutes);
app.use("/", progressionRoutes);
app.use("/", settingsRoutes);

/*
Add to above when doing flashcards in Sprint 3
const flashcardRoutes = require("./services/flashcards_service.js");
app.use("/", flashcardRoutes);
*/

// Implementing of Iteration Test 2.40
// Handle oversized payloads (413) and malformed JSON syntax (400)
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: "Payload too large (max 50kb)" });
  }
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Malformed JSON body" });
  }
  next(err);
});

// Starts Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀Server running on port ${PORT}`);
});
