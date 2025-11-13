
import { GoogleGenAI } from "@google/genai";
import type { GroundingMetadata } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
    return {
        inlineData: {
            data: base64Data,
            mimeType,
        },
    };
};

export const analyzeVideoContent = async (frames: string[], prompt: string): Promise<string> => {
    try {
        const imageParts = frames.map(frame => fileToGenerativePart(frame, 'image/jpeg'));
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: { parts: [{ text: prompt }, ...imageParts] }
        });

        return response.text;
    } catch (error) {
        console.error("Error analyzing video content:", error);
        throw new Error("Failed to analyze video. Please check the console for details.");
    }
};

export const searchWithGrounding = async (query: string): Promise<{ text: string; groundingMetadata: GroundingMetadata | undefined }> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: query,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });
        
        const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
        return { text: response.text, groundingMetadata };
    } catch (error) {
        console.error("Error with grounded search:", error);
        throw new Error("Failed to perform search. Please check the console for details.");
    }
};
