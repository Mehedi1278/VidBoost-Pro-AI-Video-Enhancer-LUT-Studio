import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getAIEnhancementDescription = async (): Promise<string> => {
  if (!API_KEY) {
    return "AI Enhancement: Upscaled to 4K, reduced noise, sharpened details, and balanced colors for a professional, cinematic look. (This is a sample message as API key is not configured).";
  }
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an AI video enhancer called VidBoost Pro. A user has just clicked the 'AI Enhance' button. 
      In one or two sentences, describe the enhancement process in a professional and exciting way. 
      Mention upscaling to 4K, noise reduction, face detail restoration, and color correction.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating AI enhancement description:", error);
    return "Failed to generate AI enhancement description. Please check your API key and network connection.";
  }
};
