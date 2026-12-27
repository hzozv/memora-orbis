/*
streak.js was implemented to handle GET /api/streak and POST /api/streak/checkin with authentication checks (401), 
initialising users with getOrCreateUser, calculating streaks through the difference in days 
(resetting currentStreak after missed days, incrementing on consecutive days, and tracking longestStreak), 
and persistence to data.json with error handling (500). 

This satisfies the Analysis requirement by motivating consistent daily revision through gamification, 
and connects to the Design module through the Dashboard Streak indicator wireframe and the users table schema 
(currentStreak, longestStreak, lastActiveDate) from the entity relationship diagram.
*/

const express = require("express");
const fs = require("fs").promises;
const path = require("path");
const { getOrCreateUser } = require("./user_service");

const router = express.Router();

const DATA_FILE = path.join(__dirname, "..", "data", "data.json");

// Listens for incoming GET requests to fetch the logged-in user's streak
router.get("/api/streak", async (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);

        // Call custom function
        let userRecord = getOrCreateUser(db, req.user.id);

        // Calculating difference between today and last active date
        // Case 1: User has a record
        if (userRecord) {
            if (userRecord.lastActiveDate) {
                const lastActiveDateString = userRecord.lastActiveDate;
                const lastActiveDateObject = new Date(`${lastActiveDateString}T00:00:00Z`);
                const todayString = new Date().toISOString().split("T")[0];
                const todayObject = new Date(`${todayString}T00:00:00Z`);
                const difference = Math.round((todayObject - lastActiveDateObject) / 86400000);
                
                if (difference > 1) {
                    userRecord.currentStreak = 0;
                    await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
                }
            }
            return res.status(200).json(userRecord);

        }
               
    } 
    
    catch (error) {
        console.error("Error fetching user record:", error);
        res.status(500).json({ error: "Failed to load user record" });
    }

});

// Listens for incoming POST requests sent by Vue's fetch() call.
router.post("/api/streak/checkin", async (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);

        db.users = db.users || [];

        const todayString = new Date().toISOString().split("T")[0];
        // Call custom function
        const userRecord = getOrCreateUser(db, req.user.id);

        // Case 1: Brand-new user (no streak record yet)
        if (!userRecord.lastActiveDate) {
            userRecord.currentStreak = 1;
            userRecord.longestStreak = Math.max(userRecord.longestStreak || 0, 1);
            userRecord.lastActiveDate = todayString;

            await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
            return res.status(200).json({ status: "updated", ...userRecord });
        }

        // Calculate calendar day difference
        const lastActiveDateObject = new Date(`${userRecord.lastActiveDate}T00:00:00Z`);
        const todayObject = new Date(`${todayString}T00:00:00Z`);
        const difference = Math.round((todayObject - lastActiveDateObject) / 86400000);

        // Case 2: Already checked in today
        if (difference === 0) {
            return res.status(200).json({ status: "unchanged", ...userRecord });
        }

        // Case 3: Consecutive day (yesterday)
        if (difference === 1) {
            userRecord.currentStreak += 1;
            userRecord.longestStreak = Math.max(userRecord.longestStreak, userRecord.currentStreak);
        } 
        
        else {
            // Case 4: Missed 1 or more days
            userRecord.currentStreak = 1;
        }

        userRecord.lastActiveDate = todayString;
        await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
        return res.status(200).json({ status: "updated", ...userRecord });

    } 
    
    catch (error) {
        console.error("Error updating streak:", error);
        res.status(500).json({ error: "Failed to update streak" });
    }
});


module.exports = router;
