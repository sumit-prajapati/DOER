import { GoogleGenAI, Type } from "@google/genai";
import { Task, Evaluation } from "../types";

const API_KEY = process.env.API_KEY || '';

// Initialize Gemini client. 
// Note: In a real app, ensure to handle missing API keys gracefully.
const ai = new GoogleGenAI({ apiKey: API_KEY });

const MODEL_FAST = 'gemini-2.5-flash';
const MODEL_SMART = 'gemini-2.5-flash'; // Using flash for speed in this interactive app, could be pro for deeper reasoning.

export const generateActionPlan = async (goal: string): Promise<Task[]> => {
  if (!API_KEY) throw new Error("API Key missing");

  const prompt = `
    You are the DOER AI coach. The user has provided a goal.
    Convert the goal into 1-3 small, concrete, DOABLE output-based tasks.
    The tasks must produce a tangible output (text, code, image, plan, etc.).
    Avoid generic "research" tasks unless they involve writing a summary.
    Keep estimated minutes between 5 and 25.
    
    Goal: ${goal}
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_FAST,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              estimatedMinutes: { type: Type.INTEGER },
              outputType: { type: Type.STRING, enum: ['text', 'code', 'image', 'other'] }
            },
            required: ["title", "description", "estimatedMinutes", "outputType"],
          },
        },
      },
    });

    const tasksRaw = JSON.parse(response.text || "[]");
    
    // Add IDs and completed status
    return tasksRaw.map((t: any, index: number) => ({
      ...t,
      id: `task-${Date.now()}-${index}`,
      completed: false,
    }));

  } catch (error) {
    console.error("Gemini Task Generation Error:", error);
    throw new Error("Failed to generate plan. Please try again.");
  }
};

export const evaluateProofOfWork = async (task: Task, proofText: string): Promise<Evaluation> => {
  if (!API_KEY) throw new Error("API Key missing");

  const prompt = `
    Evaluate the user's proof of work for the following task.
    Task: ${task.title}
    Description: ${task.description}
    
    User Submitted Proof:
    ${proofText}
    
    Provide constructive feedback. Be strict but encouraging.
    Score them from 0 to 100 based on effort and completeness relative to the task.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_SMART,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            improvements: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            nextStep: { type: Type.STRING },
            score: { type: Type.INTEGER }
          },
          required: ["strengths", "improvements", "nextStep", "score"],
        },
      },
    });

    const evaluation = JSON.parse(response.text || "{}");
    return evaluation as Evaluation;

  } catch (error) {
    console.error("Gemini Evaluation Error:", error);
    throw new Error("Failed to evaluate proof.");
  }
};