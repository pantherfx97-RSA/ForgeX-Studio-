
import { aiService } from '../services/ai.service';
import { dbService } from '../services/db.service';
import { usageService } from '../services/usage.service';
import { BuilderMode, AgentType, AIGeneration } from '../../types';

export class AIEngineController {
  static async generate(userId: string, body: { prompt: string, mode: BuilderMode, agentId: AgentType, isSecure: boolean, projectId?: string }) {
    // 1. Core AI Generation
    const output = await aiService.generate(body.prompt, body.mode, body.agentId, body.isSecure);
    
    // 2. Track Usage (Simulation)
    const tokensUsed = body.prompt.length * 4 + 5000; // Mock token calculation
    await usageService.trackUsage(userId, tokensUsed);

    // 3. Persistent Storage of Generation Record
    const generation: AIGeneration = {
      id: Math.random().toString(36).substr(2, 9),
      projectId: body.projectId,
      prompt: body.prompt,
      agentId: body.agentId,
      summary: output.architectureSummary,
      timestamp: new Date().toISOString(),
      mode: body.mode,
      output
    };

    await dbService.saveGeneration(generation);
    
    return generation;
  }

  static async getHistory(userId: string, projectId?: string) {
    // Accessing private getDB via any for the purpose of the simulated environment bridge
    const db = (dbService as any).getDB(); 
    const history = db.generations.filter((g: any) => projectId ? g.projectId === projectId : true);
    
    // Sort newest first at the source
    return history.sort((a: any, b: any) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  static async getUserUsage(userId: string) {
    return await usageService.getUsage(userId);
  }
}
