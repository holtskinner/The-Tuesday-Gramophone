
import { GoogleGenAI, Type } from "@google/genai";
import { Mood, Recommendation } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      artist: {
        type: Type.STRING,
        description: "The name of the musical artist."
      },
      song: {
        type: Type.STRING,
        description: "The title of the song."
      },
      reason: {
        type: Type.STRING,
        description: "An elegant, Art Deco-themed reason for recommending this song, related to the user's mood."
      },
    },
    required: ["artist", "song", "reason"],
  },
};

export async function getMusicRecommendations(mood: Mood): Promise<Recommendation[]> {
  const prompt = `
    You are an expert music curator for an exclusive, Art Deco-themed speakeasy that only opens on Tuesdays. Your taste is impeccable and sophisticated.
    A patron is feeling: ${mood}.
    Based on this mood, recommend exactly 3 songs that fit this mood and the Art Deco / Jazz Age aesthetic. Think jazz, blues, and early swing.
    For each song, provide the artist and the song title.
    Also, provide a short, elegant reason for the recommendation, as if you were speaking to a patron in your speakeasy.
    Return the response as a valid JSON array that strictly follows the provided schema. Do not include any text, markdown, or formatting outside of the JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const recommendations = JSON.parse(jsonText);
    
    // Basic validation
    if (!Array.isArray(recommendations)) {
        throw new Error("Invalid response format from API: not an array.");
    }
    
    return recommendations as Recommendation[];

  } catch (error) {
    console.error("Error fetching recommendations from Gemini API:", error);
    throw new Error("Failed to get a response from the Gemini API.");
  }
}
