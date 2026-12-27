/* 
tasks.js was implemented to handle GET /api/tasks and POST /api/tasks with authentication checks (401), 
input validation, auto-incremented TaskID creation, and the persistence of Gemini-generated child study materials 
to data.json with error handling (500). 

This satisfies the Analysis requirement for creating, isolating, and managing user-specific task items linked 
to generated resources, and connects to the Design module for the Dashboard Task Modal wireframe and the taskItems 
primary/foreign key schema (TaskID, UserID, TaskTitle, Stability, LastReviewed, NextReview) from the entity relationship diagram.
*/

// Handling POST in Express: https://youtu.be/SccSCuHhOw0?si=maerCf1WOb7JjBQQ
// POST requests: https://www.youtube.com/watch?v=V2_lSMpp2b8
// HTTP Status Codes: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
// Express Routing: https://expressjs.com/en/guide/routing/
// Async File I/O: https://nodejs.org/learn/manipulating-files/reading-files-with-nodejs
// Cross Platform Path Resolution: https://nodejs.org/api/path.html

const express = require("express"); // Backend Web Framework
const fs = require("fs").promises; // Node's Built-in file system
const path = require("path"); // Node's Built-in path helper
const { generateStudyMaterials } = require("./gemini_service"); // Exported service

const router = express.Router();

// Steps up from backend/services/ to backend/data/data.json
const DATA_FILE = path.join(__dirname, "..", "data", "data.json");

// Listens for incoming GET requests to fetch the logged-in user's tasks
router.get("/api/tasks", async (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);

        // Filter tasks so only the authenticated user's items are returned
        // [] to prevent error incase taskItem doesnt exsist
        const userTasks = (db.taskItems || []).filter((taskItems) => taskItems.UserID === req.user.id);
        res.status(200).json(userTasks);
    } 
    
    catch (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).json({ error: "Failed to load tasks" });
    }

});

// Listens for incoming POST requests sent by Vue's fetch() call.
router.post("/api/tasks", async (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    // Separate TaskTitle from the study context meant for Gemini
    const { title, topic, examBoard, specification, information } = req.body;

    // Implementation of Iterative Test 2.18
    if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ error: "Task Title input field is required and must be a string" });
        }
        if (title.trim().length > 200) {
            return res.status(400).json({ error: "Task Title input field must be 200 characters or fewer" });
        }

    // Implementation of Iterative Test 2.19
    const optionalFields = [
            { name: "topic", value: topic, max: 200 },
            { name: "examBoard", value: examBoard, max: 100 },
            { name: "information", value: information, max: 2000 }
        ];

        for (const field of optionalFields) {
            if (field.value !== undefined && field.value !== null) {
                if (typeof field.value !== "string") {
                    return res.status(400).json({ error: `${field.name} must be a string` });
                }
                if (field.value.trim().length > field.max) {
                    return res.status(400).json({
                        error: `${field.name} must be ${field.max} characters or fewer`
                    });
                }
            }
        }

        // Implementation of Iterative Test 2.20
        if (specification !== undefined && specification !== null && specification !== "") {
            if (typeof specification !== "string") {
                return res.status(400).json({ error: "Specification must be a string" });
            }
            try {
                const parsedUrl = new URL(specification.trim());
                if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
                    return res.status(400).json({ error: "Specification must use http:// or https://" });
                }
            } catch {
                return res.status(400).json({ error: "Invalid specification URL" });
            }
        }

    try {
        const rawData = await fs.readFile(DATA_FILE, "utf-8");
        const db = JSON.parse(rawData);

        // Ensure all collections exist in data.json
        db.taskItems = Array.isArray(db.taskItems) ? db.taskItems : [];
        db.quizzes = Array.isArray(db.quizzes) ? db.quizzes : [];
        db.flashcards = Array.isArray(db.flashcards) ? db.flashcards : [];
        db.examQuestions = Array.isArray(db.examQuestions) ? db.examQuestions : [];
        db.notes = Array.isArray(db.notes) ? db.notes : [];
        db.content = Array.isArray(db.content) ? db.content : [];

        // Auto-increment integer TaskID (PK)
        const nextTaskId =
        db.taskItems.length > 0
            ? Math.max(...db.taskItems.map((t) => t.TaskID)) + 1
            : 1;

        // Format today's date as YYYY-MM-DD for DATE fields
        const today = new Date().toISOString().split("T")[0];

        // Build the exact task schema
        const newTask = {
        TaskID: nextTaskId,       // INT (PK)
        UserID: req.user.id,      // STR (FK - links task to logged-in user)
        TaskTitle: title.trim(),  // STR
        Stability: 0.0,           // FLOAT (initial spaced-repetition stability)
        LastReviewed: today,      // DATE
        NextReview: today         // DATE (due immediately for first study session)
        };

        // Bundle the remaining inputs to pass to Gemini
        const geminiContext = {
        TaskID: nextTaskId,
        TaskTitle: title.trim(),
        topic: topic || "",
        examBoard: examBoard || "",
        specification: specification || "",
        information: information || ""
        };

        // Generate all study materials from Gemini
        const generated = await generateStudyMaterials(geminiContext, db);

        // Save the new task and all generated child records to data.json
        db.taskItems.push(newTask);
        if (generated.quizzes) db.quizzes.push(...generated.quizzes);
        if (generated.flashcards) db.flashcards.push(...generated.flashcards);
        if (generated.examQuestions) db.examQuestions.push(...generated.examQuestions);
        if (generated.note) db.notes.push(generated.note);
        if (generated.content) db.content.push(...generated.content);

        await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2));

        return res.status(201).json(newTask);
    } catch (error) {
        console.error("Error saving task:", error);
        return res.status(500).json({ error: error.message || "Failed to save task" });
    }
});

module.exports = router;