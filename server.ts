import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy init Gemini AI
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Scripture Reference & Writing Assistant Endpoint
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { mode, text, theme, category } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback helper responses if no key set
      if (mode === "scriptures") {
        return res.json({
          scriptures: [
            { reference: "Philippians 4:13", verse: "I can do all this through him who gives me strength." },
            { reference: "Psalm 119:105", verse: "Your word is a lamp for my feet, a light on my path." },
            { reference: "Proverbs 3:5-6", verse: "Trust in the LORD with all your heart and lean not on your own understanding." },
          ],
          note: "Standard biblical cross-references provided."
        });
      }
      if (mode === "editorial") {
        return res.json({
          overallAssessment: "The article presents a warm, christ-centered perspective.",
          theologicalCheck: "Sound grace-focused doctrine with clear biblical callout.",
          suggestedEdits: ["Consider adding a concluding prayer or reflection prompt for readers."],
          readabilityScore: "High (Clear & Encouraging)"
        });
      }
      return res.json({
        result: `Enhanced Content: ${text}\n\n[Note: Add personal reflection on God's enduring faithfulness in daily walking.]`
      });
    }

    if (mode === "scriptures") {
      const prompt = `You are a biblical scholar assistant for a Christian blog. Given the draft excerpt or theme: "${text || theme}", list 3 relevant Holy Bible verses (NIV, ESV, or CSB) with exact references and full text. Return JSON with key "scriptures" as array of objects { reference: string, verse: string, relevance: string }.`;
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } else if (mode === "editorial") {
      const prompt = `You are the Senior Pastoral Editor for a Christian publication. Review this draft article titled "${theme}" in category "${category}".
Content:
${text}

Analyze the draft for pastoral clarity, biblical grounding, tone (gracious, encouraging, truthful), and provide feedback for the Administrator.
Return JSON with keys:
- overallAssessment (string)
- theologicalCheck (string)
- keyStrengths (array of strings)
- suggestedEdits (array of strings)
- recommendedDecision ("approve" | "revision" | "review_needed")`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } else {
      // General writing polish & devotional tone check
      const prompt = `You are an encouraging Christian editor. Polish and enhance the following draft paragraph to be engaging, biblically encouraging, and eloquent while preserving the author's authentic voice.
Draft:
${text}

Return JSON with key "enhancedText" and "changesSummary".`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    }
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Failed to call Gemini AI" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
