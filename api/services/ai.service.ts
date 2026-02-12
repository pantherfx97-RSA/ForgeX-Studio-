
import { GoogleGenAI, Type } from "@google/genai";
import { BuilderMode, AgentType, SecurityVulnerability, GeneratedApp } from "../../types";

const AGENT_PROMPTS: Record<AgentType, string> = {
  architect: "You are the App Architect Agent. Focus on high-level system design, scalable patterns, and robust folder structures.",
  coder: "You are the Code Generator Agent. Focus on writing high-performance, idiomatic, and production-ready code.",
  debugger: "You are the Debugging Agent. Focus on identifying potential logical flaws, edge cases, and runtime errors.",
  security: "You are the Security Review Agent. Focus on OWASP standards and data sanitization."
};

class AIService {
  private getAIInstance() {
    const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : undefined;
    return new GoogleGenAI({ apiKey: apiKey || '' });
  }

  async generate(prompt: string, mode: BuilderMode, agentId: AgentType, isSecure: boolean): Promise<GeneratedApp> {
    const ai = this.getAIInstance();
    
    const secureInstruction = isSecure 
      ? "MANDATORY: Follow strict security protocols. Use secure hashing and parameterized queries. DO NOT include any hardcoded secrets."
      : "";

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [{
          parts: [{
            text: `${AGENT_PROMPTS[agentId]} ${secureInstruction}
            Design a ${mode} for: "${prompt}". 
            Return: Project Name, Architecture Summary, and Core Files with code.`
          }]
        }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projectName: { type: Type.STRING },
              architectureSummary: { type: Type.STRING },
              files: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    path: { type: Type.STRING },
                    content: { type: Type.STRING }
                  },
                  required: ["path", "content"]
                }
              }
            },
            required: ["projectName", "architectureSummary", "files"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Gemini returned an empty response.");
      }

      const parsed = JSON.parse(text.trim());
      let vulnerabilities: SecurityVulnerability[] = [];
      
      if (isSecure) {
        vulnerabilities = await this.scan(parsed.files);
      }

      return {
        ...parsed,
        id: Math.random().toString(36).substr(2, 9),
        mode,
        agentId,
        timestamp: Date.now(),
        isSecure,
        vulnerabilities
      };
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found") || error.message?.includes("API key")) {
        console.error("API Key Selection Required");
        if ((window as any).aistudio) {
          await (window as any).aistudio.openSelectKey();
        }
      }
      throw new Error(`Failed to call the Gemini API: ${error.message}`);
    }
  }

  private async scan(files: { path: string, content: string }[]): Promise<SecurityVulnerability[]> {
    const ai = this.getAIInstance();
    const filesString = files.map(f => `FILE: ${f.path}\nCONTENT:\n${f.content}`).join('\n\n---\n\n');
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [{
          parts: [{ text: `Audit this code for security vulnerabilities: ${filesString}` }]
        }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                severity: { type: Type.STRING, enum: ['low', 'medium', 'high', 'critical'] },
                file: { type: Type.STRING },
                issue: { type: Type.STRING },
                recommendation: { type: Type.STRING }
              }
            }
          }
        }
      });
      return JSON.parse(response.text?.trim() || "[]");
    } catch (e) {
      console.warn("Security scan failed, continuing without report.", e);
      return [];
    }
  }
}

export const aiService = new AIService();
