
import { dbService } from '../services/db.service';
import { aiService } from '../services/ai.service';
import { GeneratedApp, BuilderMode, AgentType, Project, AIGeneration } from '../../types';

export class ProjectController {
  static async getProjects(userId: string) {
    return await dbService.findProjectsByUserId(userId);
  }

  static async createProject(userId: string, data: any) {
    const project: Project = {
      id: Math.random().toString(36).substr(2, 9),
      ownerId: userId,
      name: data.name || 'Untitled Forge',
      description: data.description || 'No description provided.',
      status: 'Draft',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      techStack: data.techStack || ['TypeScript'],
      isSecure: !!data.isSecure
    };
    return await dbService.createProject(project);
  }

  static async generateApp(userId: string, body: { prompt: string, mode: BuilderMode, agentId: AgentType, isSecure: boolean }) {
    return await aiService.generate(body.prompt, body.mode, body.agentId, body.isSecure);
  }

  static async saveApp(userId: string, projectId: string, body: { app: GeneratedApp, prompt: string }) {
    const { app, prompt } = body;
    
    if (!app || !projectId) {
      throw new Error("Missing required application data for persistence.");
    }

    const generationRecord: AIGeneration = {
      id: app.id || Math.random().toString(36).substr(2, 9),
      projectId: projectId,
      prompt: prompt || 'Generated via ForgeX Studio',
      agentId: app.agentId,
      summary: app.architectureSummary,
      timestamp: new Date().toISOString(),
      mode: app.mode,
      output: app
    };

    // Save metadata record
    await dbService.saveGeneration(generationRecord);

    // Save actual file content
    const projectFiles = app.files.map(f => ({
      id: Math.random().toString(36).substr(2, 9),
      projectId,
      path: f.path,
      content: f.content,
      updatedAt: new Date().toISOString()
    }));

    await dbService.saveFiles(projectFiles);

    // Update project status
    await dbService.updateProject(projectId, { 
      status: 'Deployed', 
      lastModified: new Date().toISOString() 
    });

    return { success: true, projectId };
  }
}
