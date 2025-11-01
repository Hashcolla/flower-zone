
import { GoogleGenAI } from "@google/genai";

const getApiKey = (): string => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
  }
  return apiKey;
};

export const getArrangementIdeas = async (flowerName: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    const prompt = `
      You are a professional and creative florist.
      A customer bought a bunch of "${flowerName}".
      Provide three distinct and inspiring arrangement ideas for them.

      For each idea, include:
      1.  A creative name for the arrangement.
      2.  The type of vase that would work best (e.g., tall glass cylinder, rustic ceramic pitcher).
      3.  Suggestions for complementary foliage or filler flowers (e.g., eucalyptus, baby's breath).
      4.  A brief description of the overall style or mood (e.g., modern minimalist, romantic garden, bohemian chic).

      Format the entire response as a single block of Markdown. Use headings for each idea name.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating arrangement ideas:", error);
    return "I'm sorry, I'm having trouble coming up with ideas right now. Please try again later.";
  }
};
