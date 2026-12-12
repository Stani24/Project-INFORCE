

import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.GEMINI_API_KEY) {
    console.error("Missing GEMINI_API_KEY in .env");
    process.exit(1);
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.use(cors({
    origin: [
        "https://stani24.github.io",
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ]
}));

app.use(express.json({ limit: "10kb" }));

app.post("/api/coach", async (req, res) => {
    try {
        const { topic, level } = req.body;

        const validLevels = [
            "beginner",
            "intermediate",
            "advanced"
        ];

        if (
            typeof topic !== "string" ||
            topic.trim().length < 2 ||
            topic.length > 60 ||
            !validLevels.includes(level)
        ) {
            return res.status(400).json({
                error: "Невалидни данни."
            });
        }

        const prompt = `
Ти си образователен помощник в ученически сайт.

Създай персонализирана учебна препоръка на български език.

Тема: ${topic.trim()}
Ниво: ${level}

Изисквания:
1. Дай кратък план от точно 3 стъпки.
2. Предложи една конкретна практическа задача.
3. Обяснявай разбираемо и подходящо за ученик.
4. Избягвай ненужно сложни термини.
5. Не измисляй факти, ако не си сигурен.
`;

        const response = await ai.interactions.create({
            model: "gemini-3.8-flash",
            input: prompt
        });

        res.json({
            answer: response.output_text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Възникна проблем при генерирането на препоръката."
        });
    }
});
app.get("/api/quote", async (req, res) => {
    try {
        const response = await fetch(
            "https://zenquotes.io/api/random"
        );

        if (!response.ok) {
            throw new Error(`ZenQuotes error: ${response.status}`);
        }

        const data = await response.json();

        res.json({
            quote: data[0].q,
            author: data[0].a
        });

    } catch (error) {
        console.error("Quote error:", error);

        res.status(500).json({
            error: "Не успяхме да заредим мисъл."
        });
    }
});
app.get("/", (req, res) => {
    res.send("INFORCE backend is running!");
});
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
