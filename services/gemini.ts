
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateMockAnalysis(domain: string): Promise<AnalysisReport> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a realistic 30-day website log analysis report focusing EXCLUSIVELY on LLM bots and AI scrapers for the domain: ${domain}. 
    Bots to include: GPTBot, Claude-Web, ClaudeBot, CCBot, PerplexityBot, OAI-SearchBot, Google-Extended, FacebookBot, Bytespider, and Amazonbot.
    Categorize them into 'Research', 'Commercial', 'Search', or 'Aggregator'.
    Provide daily trend data for the last 30 days.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          totalBotRequests: { type: Type.NUMBER },
          detectedLlmFamilies: { type: Type.NUMBER },
          bandwidthConsumed: { type: Type.STRING },
          topAgents: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                agent: { type: Type.STRING, description: "The name of the LLM bot (e.g., GPTBot)" },
                hits: { type: Type.NUMBER },
                percentage: { type: Type.NUMBER },
                color: { type: Type.STRING },
                category: { type: Type.STRING, enum: ['Research', 'Commercial', 'Search', 'Aggregator'] }
              }
            }
          },
          dailyTrends: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                gpt: { type: Type.NUMBER },
                claude: { type: Type.NUMBER },
                others: { type: Type.NUMBER }
              }
            }
          },
          topResources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                path: { type: Type.STRING },
                hits: { type: Type.NUMBER }
              }
            }
          }
        },
        required: ["totalBotRequests", "detectedLlmFamilies", "bandwidthConsumed", "topAgents", "dailyTrends", "topResources"]
      }
    }
  });

  return JSON.parse(response.text);
}
