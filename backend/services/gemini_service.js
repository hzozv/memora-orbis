/*
gemini_service.js was implemented to handle the structured AI study-material that will be generated with @google/genai SDK. 
Model fallback, error retries (503 & 429), strict JSON schema enforcement 
(sorting notes by KnowledgeType and OrderLvl before generating quizzes, flashcards, and exam questions), 
and auto-incremented primary/foreign key mapping (QuizID, FlashcardID, ExamID, NotesID, KnowledgeID, TaskID). 

This satisfies the Analysis requirement by transforming user revision tasks into structured, 
spaced repetition ready study resources (Difficulty, Stability, Retrievability, LastReviewed, NextReview), 
and connects to the Design module with the ERD schemas of quizzes, flashcards, examQuestions, notes, and content tables. 
*/

// Getting Structured Data from Gemini: https://youtu.be/pLOrQuReDeQ?si=K28hD88xGpVJSP1p
// GoogleGenAI Documentation: https://googleapis.github.io/js-genai/release_docs/index.html
// GoogleGenAI SDK Examples: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/sdks/overview?authuser=3
// Calling generateContent in Node.js Backend (Legacy SDK): https://youtu.be/Z8F6FvMrN4o?si=0fcnJiPh50JHkCNI

const { GoogleGenAI, Type } = require("@google/genai"); // Current SDK
const { DEFAULT_SETTINGS } = require("./user_service"); // Setttings for sub-item generation

// Automatically reads GEMINI_API_KEY from .env
const ai = new GoogleGenAI({});

async function generateWithFallback(promptConfig) {
  const modelsToTry = ["gemini-3.5-flash-lite", "gemini-3.5-flash"];

  for (const model of modelsToTry) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        return await ai.models.generateContent({
          model,
          ...promptConfig,
        });
      } catch (err) {
        const isTransient = err.status === 503 || err.status === 429;
        if (!isTransient) throw err; // Don't retry on invalid API key or schema errors

        console.warn(`Model ${model} busy (attempt ${attempt}), retrying...`);
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  throw new Error(
    "All Gemini models are temporarily busy. Please try again in a moment.",
  );
}

async function generateStudyMaterials(geminiContext, existingDb, userSettings={}) {
  const { TaskID, TaskTitle, topic, examBoard, specification, information } =
    geminiContext;
  const { maxQuizGenerateLimit, maxCardGenerateLimit, maxExamGenerateLimit } = {
    ...DEFAULT_SETTINGS,
    ...userSettings,
  };
  const today = new Date().toISOString().split("T")[0];

  const prompt = `
        <metrics>
- Task Title: ${TaskTitle}
- Topic: ${topic || "None provided"}
- Exam Board: ${examBoard || "None provided"}
- Specification: ${specification || "None provided"}
- Source Notes / Information: ${information || "None provided"}
        </metrics>

        <instructions>
        Some of these metrics may say "None provided".
- If Source Notes / Information is provided, extract and sort that information by Knowledge Type and Order Level.
- If Source Notes / Information is "None provided", infer accurate, syllabus-relevant content from the Task Title, Topic, Exam Board, and Specification, and sort that instead.

        Refer to <knowledge_types> and <order_levels> when classifying each content block:
- Set "KnowledgeType" strictly to either "Declarative" or "Procedural".
- Set "OrderLvl" strictly to "Lower-order", "Mid-order", or "Higher-order" (note: Procedural knowledge only uses "Lower-order" or "Mid-order").

        After sorting the knowledge into structured content blocks inside "notes", use that sorted knowledge to generate:
1. ${maxQuizGenerateLimit} multiple-choice quizzes: each with 4 distinct "Options" and "CorrectAns" set to the 0-based integer index (0, 1, 2, or 3) of the correct option.
2. ${maxCardGenerateLimit} flashcards: concise recall prompts ("Question") and clear answers ("CorrectAns").
3. ${maxExamGenerateLimit} exam-style questions: realistic exam questions ("Question"), mark-scheme style answers ("CorrectAns"), and a helpful "Hint".
4. Structured revision "notes" with a "Title", overall "Summary", and the sorted "contentBlocks".
        </instructions>

        <knowledge_types>
        Declarative Knowledge:
- Information based on facts, concepts, and logic.
- Involves encoding content material (also called conceptual or descriptive knowledge).

        Procedural Knowledge:
- Based on actions, behaviours, and processes rather than facts or concepts.
- Knowledge of how to perform skills, calculations, or step-by-step procedures.
        </knowledge_types>

        <order_levels>
        Declarative:
- Lower-order: Direct fact recall and detail memorisation.
- Mid-order: Knowledge application, basic problem solving, and obvious relationships.
- Higher-order: Discussions, evaluation, and complex problem-solving where multiple concepts affect each other.

        Procedural:
- Lower-order: Following the rules or steps of a procedure directly.
- Mid-order: Basic knowledge application of a procedure to a problem.
        </order_levels>
        `;

  // Follow exact JSON Schema with retry + fallback
  const response = await generateWithFallback({
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          quizzes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                Question: { type: Type.STRING },
                Options: { type: Type.ARRAY, items: { type: Type.STRING } },
                CorrectAns: { type: Type.INTEGER },
                Hint: { type: Type.STRING },
              },
              required: ["Question", "Options", "CorrectAns", "Hint"],
            },
          },
          flashcards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                Question: { type: Type.STRING },
                CorrectAns: { type: Type.STRING },
                Hint: { type: Type.STRING },
              },
              required: ["Question", "CorrectAns", "Hint"],
            },
          },
          examQuestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                Question: { type: Type.STRING },
                CorrectAns: { type: Type.STRING },
                Hint: { type: Type.STRING },
              },
              required: ["Question", "CorrectAns", "Hint"],
            },
          },
          notes: {
            type: Type.OBJECT,
            properties: {
              Title: { type: Type.STRING },
              Summary: { type: Type.STRING },
              contentBlocks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    KnowledgeType: { type: Type.STRING },
                    OrderLvl: { type: Type.STRING },
                    Knowledge: { type: Type.STRING },
                    Question: { type: Type.STRING },
                    Content: { type: Type.STRING },
                  },
                  required: [
                    "KnowledgeType",
                    "OrderLvl",
                    "Knowledge",
                    "Question",
                    "Content",
                  ],
                },
              },
            },
            required: ["Title", "Summary", "contentBlocks"],
          },
        },
        required: ["quizzes", "flashcards", "examQuestions", "notes"],
      },
    },
  });

  if (!response || !response.text) {
    throw new Error("Gemini returned an empty response.");
  }

  // Strip markdown code fences if present before parsing JSON
  const cleanedText = response.text
    .replace(/^```json\s*/i, "")
    .replace(/```\s*$/, "")
    .trim();

  const geminiResponse = JSON.parse(cleanedText);

  // Helper function to calculate next auto-incremented primary key
  const getNextId = (arr, key) =>
    arr && arr.length > 0 ? Math.max(...arr.map((item) => item[key])) + 1 : 1;

  let nextQuizId = getNextId(existingDb.quizzes, "QuizID");
  let nextFlashcardId = getNextId(existingDb.flashcards, "FlashcardID");
  let nextExamId = getNextId(existingDb.examQuestions, "ExamID");
  const nextNotesId = getNextId(existingDb.notes, "NotesID");
  let nextKnowledgeId = getNextId(existingDb.content, "KnowledgeID");

  // Map AI output to exact schemas (with safe array fallbacks)
  const formattedQuizzes = (geminiResponse.quizzes || []).map((q) => ({
    QuizID: nextQuizId++,
    TaskID,
    Difficulty: 5,
    Stability: 0.0,
    Retrievability: 1.0,
    LastReviewed: today,
    NextReview: today,
    Question: q.Question,
    Options: q.Options,
    CorrectAns: q.CorrectAns,
    Hint: q.Hint,
  }));

  const formattedFlashcards = (geminiResponse.flashcards || []).map((f) => ({
    FlashcardID: nextFlashcardId++,
    TaskID,
    Difficulty: 5,
    Stability: 0.0,
    Retrievability: 1.0,
    LastReviewed: today,
    NextReview: today,
    Question: f.Question,
    CorrectAns: f.CorrectAns,
    Hint: f.Hint,
  }));

  const formattedExamQuestions = (geminiResponse.examQuestions || []).map(
    (e) => ({
      ExamID: nextExamId++,
      TaskID,
      Difficulty: 5,
      Stability: 0.0,
      Retrievability: 1.0,
      LastReviewed: today,
      NextReview: today,
      Question: e.Question,
      CorrectAns: e.CorrectAns,
      Hint: e.Hint,
    }),
  );

  const notesData = geminiResponse.notes || {
    Title: TaskTitle,
    Summary: "",
    contentBlocks: [],
  };

  const formattedNote = {
    NotesID: nextNotesId,
    TaskID,
    Title: notesData.Title,
    Summary: notesData.Summary,
  };

  const formattedContent = (notesData.contentBlocks || []).map((c) => ({
    KnowledgeID: nextKnowledgeId++,
    NotesID: nextNotesId,
    KnowledgeType: c.KnowledgeType,
    OrderLvl: c.OrderLvl,
    Knowledge: c.Knowledge,
    Question: c.Question,
    Content: c.Content,
  }));

  return {
    quizzes: formattedQuizzes,
    flashcards: formattedFlashcards,
    examQuestions: formattedExamQuestions,
    note: formattedNote,
    content: formattedContent,
  };
}

module.exports = { generateStudyMaterials };
