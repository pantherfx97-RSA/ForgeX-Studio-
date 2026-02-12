
import { GoogleGenAI, Type } from "@google/genai";
import { BuilderMode, AgentType, SecurityVulnerability } from "../types";

const AGENT_PROMPTS: Record<AgentType, string> = {
  architect: "You are the App Architect Agent. Focus on high-level system design, scalable patterns, and robust folder structures. Prioritize clear documentation and clean boundaries.",
  coder: "You are the Code Generator Agent. Focus on writing high-performance, idiomatic, and production-ready code. Implement features deeply and avoid placeholders.",
  debugger: "You are the Debugging Agent. Focus on identifying potential logical flaws, edge cases, and runtime errors. Provide fixes with detailed explanations of why the bug occurred.",
  security: "You are the Security Review Agent. Focus on OWASP standards, data sanitization, secure authentication flows, and dependency vulnerability assessment."
};

const getAI = () => {
  const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : undefined;
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

/**
 * Generates an initial application structure using Gemini 3 Pro.
 */
export const generateAppStructure = async (
  prompt: string, 
  mode: BuilderMode, 
  agentId: AgentType = 'architect',
  isSecure: boolean = false
) => {
  const ai = getAI();
  
  const modeInstructions = {
    'Full App': 'Design a full-stack technical structure including frontend, backend, and database integration.',
    'Frontend': 'Design a frontend-only project focusing on UI components, state management, and styling.',
    'Backend': 'Design a backend-only project focusing on API routes, controllers, and middleware.',
    'Database Schema': 'Design a comprehensive database schema including table relationships, indexes, and initial migrations.'
  };

  const secureInstruction = isSecure 
    ? "MANDATORY: Follow strict security protocols. Use secure hashing, sanitization, and parameterized queries. DO NOT include any hardcoded secrets or sensitive placeholders. Add security headers and CORS policy boilerplates where applicable."
    : "";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{
        parts: [{
          text: `${AGENT_PROMPTS[agentId]}
          ${secureInstruction}
          Design a ${mode} structure for the following idea: "${prompt}". 
          ${modeInstructions[mode]}
          
          Requirements:
          1. Return a project name.
          2. Provide an architecture summary explaining the tech stack and key features.
          3. Provide a list of core files with their initial boiler-plate code.`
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

    const parsed = JSON.parse(response.text?.trim() || "{}");
    
    let vulnerabilities: SecurityVulnerability[] = [];
    if (isSecure && parsed.files) {
      vulnerabilities = await scanCodeForVulnerabilities(parsed.files);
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
  } catch (err: any) {
    if (err.message?.includes("Requested entity was not found") && (window as any).aistudio) {
      await (window as any).aistudio.openSelectKey();
    }
    throw err;
  }
};

/**
 * Scans generated code for potential vulnerabilities.
 */
export const scanCodeForVulnerabilities = async (files: { path: string, content: string }[]): Promise<SecurityVulnerability[]> => {
  const ai = getAI();
  const filesString = files.map(f => `FILE: ${f.path}\nCONTENT:\n${f.content}`).join('\n\n---\n\n');
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{
        parts: [{ text: `Act as a senior security auditor. Scan the following code for vulnerabilities:\n\n${filesString}\n\nReturn a detailed vulnerability report in JSON format.` }]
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
            },
            required: ["severity", "file", "issue", "recommendation"]
          }
        }
      }
    });

    return JSON.parse(response.text?.trim() || "[]");
  } catch (e) {
    return [];
  }
};

/**
 * Provides AI assistance for coding tasks.
 */
export const chatWithAI = async (
  message: string, 
  context: { fileList: string[], currentFile?: { path: string, content: string } },
  agentId: AgentType = 'coder'
) => {
  const ai = getAI();
  
  const contextPrompt = `
    ${AGENT_PROMPTS[agentId]}
    You are ForgeX AI.
    Current Project Files: ${context.fileList.join(', ')}
    ${context.currentFile ? `Currently viewing: ${context.currentFile.path}\nContent:\n${context.currentFile.content}` : 'No file currently selected.'}
    
    User Query: ${message}
    
    Provide helpful, concise, and technically accurate advice. If asked to modify code, provide the updated code block clearly.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{ parts: [{ text: contextPrompt }] }],
    });

    return response.text || "I was unable to generate a response.";
  } catch (err: any) {
    if (err.message?.includes("Requested entity was not found") && (window as any).aistudio) {
      await (window as any).aistudio.openSelectKey();
    }
    throw err;
  }
};
