import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini API
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateMarketingContent = async (
  topic: string,
  platform: string,
  tone: string
): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key missing. Returning mock data.");
    return `[MOCK GENERATION - MISSING API KEY]\n\nHere is a ${tone} post for ${platform} about "${topic}":\n\n🚀 Transform your business with NovaMedia! \n\n#Growth #${topic.replace(/\s/g, '')} #Innovation`;
  }

  try {
    const prompt = `
      Act as a world-class marketing copywriter. 
      Generate a ${tone} ${platform} post about "${topic}".
      Include emojis where appropriate.
      Include 3-5 relevant hashtags at the end.
      Keep it engaging and concise.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please check your API configuration.";
  }
};

export const qualifyLeadAI = async (businessData: any): Promise<{ score: number, reasoning: string }> => {
  if (!apiKey) {
    return { score: 75, reasoning: "Mock reasoning: Good location, missing website." };
  }

  try {
    const prompt = `
      Analyze this lead for a digital agency service:
      ${JSON.stringify(businessData)}
      
      Return a JSON object with:
      - score: number (0-100)
      - reasoning: string (short explanation)
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Lead Scoring Error", error);
    return { score: 0, reasoning: "Error in analysis" };
  }
};
