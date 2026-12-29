/*
Add Sub-Problem Objective
*/

const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const router = express.Router();

const DATA_FILE = path.join(__dirname, "..", "data", "data.json");

// Listen for incoming GET requests to fetch the logged in user's flashcards
router.get("/api/flashcards", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const rawData = await fs.readFile(DATA_FILE, "utf-8");
    const db = JSON.parse(rawData);

    // Find all TaskIDs belonging to the logged-in user
    const userTaskIds = new Set(
      (db.taskItems || [])
        .filter((task) => task.UserID === req.user.id)
        .map((task) => task.TaskID),
    );

    // Return only flashcards linked to the user's tasks
    let userFlashcards = (db.flashcards || []).filter((card) =>
      userTaskIds.has(card.TaskID),
    );

    // Optional: filter by a specific taskId (e.g. /api/flashcards?taskId=3)
    const { taskId, dueOnly } = req.query;
    if (taskId !== undefined && taskId !== "") {
      const targetTaskId = Number(taskId);
      userFlashcards = userFlashcards.filter(
        (card) => card.TaskID === targetTaskId,
      );
    }

    // Optional: filter to cards due today or earlier (e.g. &dueOnly=true)
    if (dueOnly === "true") {
      const endOfToday = new Date();
      endOfToday.setHours(23, 59, 59, 999);

      userFlashcards = userFlashcards.filter((card) => {
        if (!card.nextReviewed) return true; // Include cards never reviewed yet
        return new Date(card.nextReviewed) <= endOfToday;
      });
    }

    return res.status(200).json(userFlashcards);
  } catch (error) {
    console.error("Error fetching flashcards:", error);
    return res.status(500).json({ error: "Failed to load flashcards" });
  }
});

// Listen for incoming POST requests so users can add their own flashcards
router.post("/api/flashcards", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
});

// Listen for incoming PUT requests so users can edit their flashcards
router.put("/api/flashcards/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
});

// Listen for incoming DELETE requests so users can delete their flashcards from data.json
router.delete("/api/flashcards/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
});

module.exports = router;
