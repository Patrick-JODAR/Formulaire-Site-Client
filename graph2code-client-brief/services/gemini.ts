import { GoogleGenAI } from "@google/genai";
import { ProjectData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateUIInspiration = async (
  sectionName: string,
  data: ProjectData
): Promise<string | null> => {
  try {
    const prompt = `
      Create a high-fidelity, professional website UI wireframe/mockup for the "${sectionName}" section.
      
      Context:
      - Business Industry: ${data.industry || "General Business"}
      - Target Audience: ${data.audience || "General Public"}
      - Visual Style: ${data.stylePreference}
      
      Requirements:
      - The image should be clean, modern, and suitable for a web design brief.
      - Focus on layout and structure relevant to a "${sectionName}".
      - High resolution, detailed.
      - Do not include text explanation, just the visual representation.
    `;

    // Using gemini-2.5-flash-image for fast image generation or gemini-3-pro-image-preview for high quality
    // Defaulting to flash-image for speed in a wizard context
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating UI inspiration:", error);
    return null;
  }
};
