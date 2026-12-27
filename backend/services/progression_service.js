/* 
progression.js was implemented to handle GET /api/progression and POST /api/progression with strict numeric/range validation 
for xpGained (400 for non-numbers, <= 0, or > 1000), automatic user record initialisation via getOrCreateUser, 
authentication checks (401), and persistence to data.json with error handling (404, 500). 

This satisfies the Analysis requirement for gamified studying, validated XP progression, and connects to the Design module 
for the ProgressionComponent.vue progress bar wireframe and the users table schema (currentLvl, currentXp, currentMaxXp, 
totalXp, overflowedXp) from the entity relationship diagram. 
*/

const express = require("express");
const fs = require("fs").promises;
const path = require("path");
const { getOrCreateUser } = require("./user_service");

const router = express.Router();

const DATA_FILE = path.join(__dirname, "..", "data", "data.json");

// Listen for incoming GET requests to fetch the logged in user's progression stats
router.get("/api/progression", async (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);
        const existingCount = (db.users || []).length;
        const user = getOrCreateUser(db, req.user.id);
        if (db.users.length > existingCount) {
            await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
        }
        return res.status(200).json({
            currentLvl: user.currentLvl ?? 1,
            currentXp: user.currentXp ?? 0,
            currentMaxXp: user.currentMaxXp ?? 20,
            totalXp: user.totalXp ?? 0,
            overflowedXp: user.overflowedXp ?? 0
            });
        } catch (error) {
            console.error("Error fetching progression:", error);
            return res.status(500).json({ error: "Failed to fetch progression" });
        }
});

// Listen for incoming POST requests to send data from vue
router.post("/api/progression", async (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    const { xpGained } = req.body;
    
     // Implementation of Iterative Testing 2.30
    if (typeof xpGained !== "number" || !Number.isFinite(xpGained)) {
        return res.status(400).json({ error: "xpGained must be a valid number" });
    }

    // Implementation of Iterative Testing 2.29
    if (xpGained <= 0) {
        return res.status(400).json({ error: "xpGained must be greater than 0" });
    }

    // Implementation of Iterative Testing 2.31
    if (xpGained > 1000) {
        return res.status(400).json({ error: "xpGained exceeds the maximum allowed reward (1000)" });
    }

    try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);

        const user = db.users.find((u) => u.UserID === req.user.id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        // Add XP and handle level-up overflow
        user.currentXp = (user.currentXp || 0) + (xpGained || 0);
        user.totalXp = (user.totalXp || 0) + (xpGained || 0);
        user.overflowedXp = 0;

        while (user.currentXp >= user.currentMaxXp) {
            user.overflowedXp = user.currentXp - user.currentMaxXp;
            user.currentXp = user.overflowedXp;
            user.currentLvl += 1;
            user.currentMaxXp = Math.round(user.currentMaxXp * 1.1); 
        }

        await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2));
        return res.status(200).json(user);
    } catch (error) {
        console.error("Error updating progression:", error);
        return res.status(500).json({ error: "Failed to update progression" });
    }
});

module.exports = router;