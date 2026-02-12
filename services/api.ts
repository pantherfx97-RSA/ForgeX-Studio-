
import { apiRouter } from '../api/routes/api.router';
import { Project, GeneratedApp, BuilderMode, AgentType, AIGeneration, UsageStats } from '../types';

/**
 * CLIENT-SIDE API BRIDGE
 * Bridges the UI to the simulated cloud backend service.
 */
class ApiBridge {
  private get token(): string | null {
    return localStorage.getItem('forgex_token');
  }

  private async call(path: string, method: string = 'GET', body: any = null) {
    const headers = {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json'
    };
    
    const response: any = await apiRouter(path, method, body, headers);
    
    if (response && response.error) {
      throw new Error(response.error);
    }
    
    return response;
  }

  // Auth
  async login() {
    // Cast response to any to resolve property access errors on the union return type from apiRouter
    const res = await apiRouter('/auth/login', 'POST', {}, {}) as any;
    localStorage.setItem('forgex_token', res.token);
    return res.user;
  }

  // Projects
  async getProjects(): Promise<Project[]> {
    return await this.call('/projects');
  }

  async createProject(data: Partial<Project>): Promise<Project> {
    return await this.call('/projects', 'POST', data);
  }

  // AI Engine
  async generateApp(prompt: string, mode: BuilderMode, agentId: AgentType, isSecure: boolean): Promise<AIGeneration> {
    return await this.call('/ai/generate', 'POST', { prompt, mode, agentId, isSecure });
  }

  async getAIHistory(): Promise<AIGeneration[]> {
    return await this.call('/ai/history');
  }

  async getUsage(): Promise<UsageStats> {
    return await this.call('/ai/usage');
  }

  async saveApp(projectId: string, app: GeneratedApp, prompt: string) {
    return await this.call(`/projects/${projectId}/save`, 'POST', { app, prompt });
  }

  // Deployment
  async deploy(projectId: string, environment: 'Development' | 'Production') {
    return await this.call(`/projects/${projectId}/deploy`, 'POST', { environment });
  }

  // Waitlist
  async joinWaitlist(data: { name: string; email: string; role: string }) {
    return await apiRouter('/waitlist/signup', 'POST', data, {});
  }
}

export const api = new ApiBridge();
