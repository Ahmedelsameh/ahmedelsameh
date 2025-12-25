
import { GoogleGenAI, Type } from "@google/genai";
import { PersonalityResponse, MovieItem } from "./types";

const MODEL_NAME = 'gemini-3-flash-preview';

export const analyzeUserTastes = async (favorites: string[], lang: 'ar' | 'en' = 'ar'): Promise<PersonalityResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const langContext = lang === 'ar' ? "Arabic" : "English";
  
  const prompt = `You are "Al Sameh Movie" (السامح موڤي).
  Analyze these ${favorites.length} favorite movies/series: ${favorites.join(", ")}.
  
  REQUIRED OUTPUT (JSON):
  1. analysis: A 2-3 sentence deep psychological profile in ${langContext}.
  2. genres: Top 5 favorite genres in ${langContext}.
  3. recommendations: List of 15-20 movies/series.
  
  POSTER RULES:
  - For each recommendation, MUST provide the 'posterUrl'.
  - The URL must be the OFFICIAL ORIGINAL POSTER.
  - Preferably use TMDB (https://image.tmdb.org/p/w600_and_h900_bestv2/...) or official IMDb image links.
  
  CONTENT RULES: 
  - Descriptions for recommendations must be in ${langContext}.
  - Ensure the response is strictly valid JSON.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: { type: Type.STRING },
          genres: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['movie', 'series'] },
                genre: { type: Type.ARRAY, items: { type: Type.STRING } },
                description: { type: Type.STRING },
                rating: { type: Type.NUMBER },
                year: { type: Type.STRING },
                posterUrl: { type: Type.STRING }
              },
              required: ["id", "title", "type", "description", "rating", "year", "posterUrl"]
            }
          }
        },
        required: ["analysis", "genres", "recommendations"]
      }
    }
  });

  try {
    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text.trim()) as PersonalityResponse;
  } catch (e) {
    console.error("Parse error:", e);
    throw e;
  }
};

export const mixMovies = async (title1: string, title2: string, lang: 'ar' | 'en' = 'ar'): Promise<MovieItem> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const langContext = lang === 'ar' ? "Arabic" : "English";
  
  const prompt = `Mix "${title1}" and "${title2}" into a new DIFFERENT movie/series suggestion.
  Return a JSON object with: id, title, type, genre (array), description (in ${langContext}, explaining why this mix works), rating, and year. 
  Include a 'posterUrl' for the most similar existing official movie poster to represent this mix.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['movie', 'series'] },
          genre: { type: Type.ARRAY, items: { type: Type.STRING } },
          description: { type: Type.STRING },
          rating: { type: Type.NUMBER },
          year: { type: Type.STRING },
          posterUrl: { type: Type.STRING }
        },
        required: ["id", "title", "type", "description", "rating", "year", "posterUrl"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as MovieItem;
};
