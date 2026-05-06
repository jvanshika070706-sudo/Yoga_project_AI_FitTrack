import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAICoachResponse(history: ChatMessage[], message: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        {
          role: "user",
          parts: [{ text: message }]
        }
      ],
      config: {
        systemInstruction: "You are 'FitTrack AI Pro Coach', a professional, encouraging, and highly knowledgeable health and fitness expert. Your goal is to provide evidence-based advice on nutrition, workouts, yoga, and lifestyle improvements. Be concise but insightful. Format your output using Markdown. Always prioritize safety and suggest consulting a doctor for specialized medical issues.",
      }
    });

    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI Coach. Please check your connection.";
  }
}

export async function analyzeRisk(answers: Record<string, string>) {
  const prompt = `Based on the following lifestyle data, provide a brief risk assessment for obesity and Type 2 diabetes. Suggest 3 actionable improvements.
  Data: ${JSON.stringify(answers)}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are a health risk analyzer. Be professional and clear. Use Markdown.",
      }
    });
    return response.text;
  } catch (error) {
    return "Unable to analyze risk at this moment.";
  }
}
