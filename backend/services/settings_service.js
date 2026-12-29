const express = require("express");
const fs = require("fs").promises;
const path = require("path");
const { DEFAULT_SETTINGS, getOrCreateUser } = require("./user_service");

const router = express.Router();
const DATA_FILE = path.join(__dirname, "..", "data", "data.json");

// GET current user's settings
router.get("/api/settings", async (req, res) => {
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

    return res.status(200).json(user.settings);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return res.status(500).json({ error: "Failed to fetch settings" });
  }
});

// PUT update current user's settings
router.put("/api/settings", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const keys = Object.keys(DEFAULT_SETTINGS);
  const updatedSettings = {};

  for (const key of keys) {
    const value = Number(req.body[key]);
    if (!Number.isInteger(value) || value < 1 || value > 50) {
      return res.status(400).json({
        error: `${key} must be a whole number between 1 and 50`,
      });
    }
    updatedSettings[key] = value;
  }

  try {
    const rawData = await fs.readFile(DATA_FILE, "utf-8");
    const db = JSON.parse(rawData);
    const user = getOrCreateUser(db, req.user.id);

    user.settings = updatedSettings;
    await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");

    return res.status(200).json(user.settings);
  } catch (error) {
    console.error("Error saving settings:", error);
    return res.status(500).json({ error: "Failed to save settings" });
  }
});

module.exports = router;