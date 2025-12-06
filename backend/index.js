const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL_NAME = "gemini-2.5-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_API_KEY}`;


const buildAnalysisPrompt = (text) => {
    return `
    You are an expert Social Media Sentiment Analyst and Psychologist. 
    Analyze the following text.

    TEXT TO ANALYZE:
    "${text}"

    Your task is to perform a deep-dive analysis. Do not just look for keywords; understand the context, slang, and irony.
    
    Return ONLY a valid JSON object with the exact structure below. Do not add Markdown formatting (like \`\`\`json).

    {
        "meta": {
            "total_comments_analyzed": "Estimate count based on text (if applicable, else 1)",
            "dominant_language": "e.g., English, Hindi, Spanish"
        },
        "overall_sentiment": {
            "score": (number -1.0 to 1.0),
            "label": "Positive" | "Negative" | "Neutral" | "Mixed",
            "confidence": (number 0-100)
        },
        "emotional_spectrum": {
            "joy": (percentage 0-100),
            "anger": (percentage 0-100),
            "sadness": (percentage 0-100),
            "fear": (percentage 0-100),
            "surprise": (percentage 0-100)
        },
        "advanced_metrics": {
            "sarcasm_probability": (percentage 0-100, indicate how likely the comments are being sarcastic),
            "toxicity_level": (percentage 0-100, indicate hostility or aggression),
            "subjectivity": (percentage 0-100, is this opinion-based or fact-based?)
        },
        "aspect_based_analysis": [
            {
                "aspect": "e.g., Price, Customer Service, Image Quality",
                "sentiment": "Positive" | "Negative",
                "quote": "A short snippet from comments proving this"
            }
        ],
        "key_themes": ["List 3-5 recurring topics or hashtags"],
        "summary": "A professional executive summary of the public perception (max 3 sentences).",
        "recommendation": "One actionable step the author should take based on this feedback."
    }
    `;
};


const callGeminiAPI = async (prompt) => {
    if (!GEMINI_API_KEY) {
        throw new Error("Server configuration error: GEMINI_API_KEY is missing.");
    }

    const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.4,
            response_mime_type: "application/json"
        }
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Gemini API Error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();

        if (!data.candidates || data.candidates.length === 0) {
            throw new Error("Gemini returned no candidates.");
        }

        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error("Gemini API Call Failed:", error);
        throw error;
    }
};


app.post('/analyze', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({
            success: false,
            error: 'Missing Data',
            message: 'Please provide text to analyze.'
        });
    }

    const prompt = buildAnalysisPrompt(text);

    try {
        console.log("Analyzing...");
        const rawResult = await callGeminiAPI(prompt);

        let cleanedResult = rawResult.replace(/```json/g, '').replace(/```/g, '').trim();
        const jsonResult = JSON.parse(cleanedResult);

        res.json({
            success: true,
            timestamp: new Date().toISOString(),
            data: jsonResult
        });
    } catch (error) {
        console.error("Analysis Error:", error);
        res.status(500).json({
            success: false,
            error: 'Analysis Failed',
            message: error.message || 'An internal server error occurred.'
        });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', model: MODEL_NAME });
});

app.listen(port, () => {
    console.log(`\n🚀 SocialSensAI Server running at http://localhost:${port}`);
    console.log(`   - Model: ${MODEL_NAME}`);
    console.log(`   - Endpoint: POST /analyze`);
});