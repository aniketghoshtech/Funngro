import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "2mb" }));

  // Initialize Gemini AI client server-side lazily or safely
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Skill & Project Matching Endpoint
  app.post("/api/match-skills", async (req, res) => {
    try {
      const { skills, Interests, bio } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          success: true,
          fallback: true,
          recommendations: [
            {
              title: "Frontend Web Developer for E-Commerce App",
              category: "Website Design",
              payout: "₹4,500 - ₹8,000",
              duration: "2 weeks",
              matchScore: 95,
              reason: "Matches your React & HTML skills perfectly with quick turnarounds.",
            },
            {
              title: "Social Media Banner & Reel Designer",
              category: "Graphic Design",
              payout: "₹2,500 - ₹5,000",
              duration: "1 week",
              matchScore: 90,
              reason: "Great for building your creative portfolio while earning fast.",
            },
            {
              title: "AI Prompt Optimization & Content Reviewer",
              category: "AI Content",
              payout: "₹3,000 - ₹6,500",
              duration: "10 days",
              matchScore: 88,
              reason: "High growth field requiring your enthusiasm and attention to detail.",
            },
          ],
        });
      }

      const prompt = `You are Funngro's AI Talent Career Advisor for Indian teenagers aged 13-19. 
The teen user submitted:
- Skills: ${skills || "General web design, graphics, basic coding, social media"}
- Interests: ${Interests || "Tech, Design, AI, Content Creation"}
- Bio: ${bio || "Passionate student looking to build experience"}

Generate 3 realistic, high-value project recommendations from top Indian startups for this teenager on Funngro.
Return ONLY valid JSON matching this structure:
{
  "recommendations": [
    {
      "title": "string",
      "category": "string (one of: Website Design, Graphic Design, Social Media, AI Content, App Testing, Video Editing)",
      "payout": "string in INR e.g. ₹3,500 - ₹6,000",
      "duration": "string e.g. 1-2 weeks",
      "matchScore": number between 85 and 99,
      "reason": "string why this is a great match for their growth and earning"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const jsonText = response.text || "{}";
      const parsed = JSON.parse(jsonText);
      return res.json({ success: true, ...parsed });
    } catch (err: any) {
      console.error("Error in /api/match-skills:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to generate skill match recommendations",
      });
    }
  });

  // Vite middleware for development vs production static serve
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
    console.log(`Funngro Server running on http://localhost:${PORT}`);
  });
}

startServer();
