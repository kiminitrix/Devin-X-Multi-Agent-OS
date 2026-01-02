
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AgentRole } from "../types";
import { SYSTEM_INSTRUCTIONS } from "../constants";

const API_KEY = process.env.API_KEY;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    if (!API_KEY) {
      console.warn("API_KEY is not defined in environment variables.");
    }
    this.ai = new GoogleGenAI({ apiKey: API_KEY || "" });
  }

  async runAgentTask(role: AgentRole, prompt: string, context: string = "") {
    const model = 'gemini-3-flash-preview';
    
    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: `Context: ${context}\n\nTask: ${prompt}`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTIONS[role],
          temperature: 0.7,
          topP: 0.95,
        }
      });

      return response.text || "No output generated.";
    } catch (error) {
      console.error(`Agent ${role} failed:`, error);
      return `Error: ${error instanceof Error ? error.message : "Unknown error"}`;
    }
  }

  async generatePlan(objective: string) {
    const model = 'gemini-3-flash-preview';
    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: `Create a detailed execution plan for the following objective: ${objective}`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTIONS[AgentRole.PLANNER],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              objective: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    description: { type: Type.STRING },
                    assignedTo: { type: Type.STRING, enum: Object.values(AgentRole) },
                  },
                  required: ["id", "description", "assignedTo"]
                }
              }
            },
            required: ["objective", "steps"]
          }
        }
      });

      return JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Plan generation failed:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
