import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const summarizeDreamWithCustomLogic = async (content, mood, tags) => {
    try {
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_api_key_here') {
             return fallbackAnalysis(content, mood, tags);
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `Analyze this dream log and provide a short, meaningful, and slightly poetic summary (2-3 sentences).
        Dream Content: "${content}"
        User Mood: ${mood || 'Not specified'}
        Suggested Tags: ${Array.isArray(tags) ? tags.join(', ') : (tags || 'None')}
        
        The summary should focus on the psychological or emotional undertones.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return text.trim() || fallbackAnalysis(content, mood, tags);

    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        return fallbackAnalysis(content, mood, tags);
    }
};

const fallbackAnalysis = (content, mood, tags) => {
    let moodPart = "";
    if (mood) {
        moodPart = `This dream reflects a ${mood.toLowerCase()} emotional state. `;
    }

    let thematicPart = "The imagery suggests you are processing current life events. ";
    if (tags && (Array.isArray(tags) ? tags.length > 0 : tags)) {
        const tagList = Array.isArray(tags) ? tags.slice(0, 3) : tags.split(',').slice(0, 3);
        thematicPart = `Key themes of ${tagList.join(", ")} indicate your subconscious is exploring these concepts. `;
    }

    let contentPart = "";
    if (content && content.length > 20) {
        const firstSentence = content.split(/[.!?]/)[0].substring(0, 50).trim();
        contentPart = `Your focus on "${firstSentence}..." highlights an area of focus for you right now.`;
    }

    return `${moodPart}${thematicPart}${contentPart}`.trim() || "This dream appears to be a unique reflection of your inner thoughts.";
};

