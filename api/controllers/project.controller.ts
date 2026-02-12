
import { dbService } from '../services/db.service';
import { aiService } from '../services/ai.service';
import { GeneratedApp, BuilderMode, AgentType, Project } from '../../types';

export class ProjectController {
  static async getProjects(userId: string) {
    return await dbService.findProjectsByUserId(userId);
  }

  static async createProject(userId: string, data: any) {
    const project: Project = {
      id: Math.random().toString(36).substr(2, 9),
      ownerId: userId,
      name: data.name,
      description: data.description,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      techStack: data.techStack || [],
      isSecure: data.isSecure
    };
    return await dbService.createProject(project);
  }

  static async generateApp(userId: string, body: { prompt: string, mode: BuilderMode, agentId: AgentType, isSecure: boolean }) {
    return await aiService.generate(body.prompt, body.mode, body.agentId, body.isSecure);
  }

  static async saveApp(userId: string, projectId: string, body: { app: GeneratedApp, prompt: string }) {
    const { app, prompt } = body;
    
    // Save metadata
    // FIX: Added required 'output' property to comply with AIGeneration interface
    await dbService.saveGeneration({
      id: app.id,
      projectId,
      prompt,
      agentId: app.agentId,
      summary: app.architectureSummary,
      timestamp: new Date().toISOString(),
      mode: app.mode,
      output: app
    });

    // Save actual files
    const projectFiles = app.files.map(f => ({
      id: Math.random().toString(36).substr(2, 9),
      projectId,
      path: f.path,
      content: f.content,
      updatedAt: new Date().toISOString()
    }));

    await dbService.saveFiles(projectFiles);
    return { success: true };
  }
}
