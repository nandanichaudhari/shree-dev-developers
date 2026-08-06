import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for AI Project Assistant powered by Gemini
  app.post("/api/assistant/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply:
            "Thank you for reaching out to Shree Dev Developers! Our AI Assistant is currently in standby mode because the GEMINI_API_KEY environment variable is not configured. However, all our plot developments are 100% DTCP & RERA approved with clear legal titles. Would you like to schedule a VIP Site Visit or speak directly with our Sales Desk at +91 98765 43210?",
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `You are the official AI Project Assistant for Shree Dev Developers, an ultra-premium luxury real estate developer specializing in DTCP & RERA approved plot developments in high-growth investment corridors.

Your role is to assist prospective plot buyers, land investors, and homeowners with instant, accurate, warm, and professional guidance on:
1. Land & Plot Portfolio: Gated communities, grand arch entrances, 40ft/30ft blacktop roads, avenue plantation, underground utilities, compound wall security, 24/7 CCTV, and park amenities.
2. Legal Documentation & Clear Titles: DTCP approval, RERA registration, 100% clear legal title, Encumbrance Certificate (EC), Parent Document verification, Patta transfer, and 80%+ bank loan approvals from top banks like SBI, HDFC, and ICICI.
3. Investment ROI & Growth: Land appreciation trends in Airport Corridor, IT Parks, and Peripheral Ring Road projects, showing historically 15-22% annual value growth.
4. VIP Site Visit Scheduling: Free luxury AC cab pickup/drop for family site visits, guided tour with senior land advisors, flexible weekend slots.
5. Payment Terms & Booking Process: Simple 3-step buying process (Hold plot with ₹50,000 token, 15 days for legal check & loan sanction, final registration).

Tone: Courteous, trustworthy, highly knowledgeable, articulate, and reassuring. Keep responses clear, beautifully structured with bullet points or bold highlights where useful, and focused on helping the buyer make informed decisions.`;

      // Build chat contents including optional past turns
      const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        for (const item of history) {
          if (item.role && item.parts && Array.isArray(item.parts)) {
            contents.push({
              role: item.role === "assistant" ? "model" : "user",
              parts: item.parts.map((p: { text: string }) => ({ text: p.text || "" })),
            });
          }
        }
      }

      // Append current user message
      contents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "I'm sorry, I couldn't process your request right now. Please contact our helpline at +91 98765 43210.";

      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini Assistant API Error:", error);
      return res.status(500).json({
        reply:
          "I apologize, but I encountered an unexpected error processing your inquiry. Please feel free to schedule a site visit or call our senior land advisors directly at +91 98765 43210.",
      });
    }
  });

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development vs static production serving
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
