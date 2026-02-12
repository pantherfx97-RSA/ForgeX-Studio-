
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { rateLimiter, sanitizePrompt } from '../middleware/security.middleware';
import { ProjectController } from '../controllers/project.controller';
import { AIEngineController } from '../controllers/ai_engine.controller';
import { deploymentService } from '../services/deployment.service';
import { cryptoService } from '../services/crypto.service';
import { dbService } from '../services/db.service';
import { WaitlistEntry } from '../../types';

export const apiRouter = async (path: string, method: string, body: any, headers: Record<string, string>) => {
  const req: AuthRequest = { headers };
  
  // Public Routes
  if (path === '/auth/login') {
    const user = { id: 'u1', name: 'Alex Dev', role: 'Developer' };
    const token = await cryptoService.signToken(user);
    return { token, user };
  }

  if (path === '/waitlist/signup' && method === 'POST') {
    const entry: WaitlistEntry = {
      id: Math.random().toString(36).substr(2, 9),
      name: body.name,
      email: body.email,
      role: body.role,
      signupDate: new Date().toISOString()
    };
    await dbService.saveWaitlistEntry(entry);
    return { success: true };
  }

  try {
    await authMiddleware(req);
    const userId = req.user!.id;

    rateLimiter(userId);

    if (path === '/projects' && method === 'GET') {
      return await ProjectController.getProjects(userId);
    }

    if (path === '/projects' && method === 'POST') {
      return await ProjectController.createProject(userId, body);
    }

    // AI Engine Routes
    if (path === '/ai/generate' && method === 'POST') {
      const sanitized = sanitizePrompt(body.prompt);
      return await AIEngineController.generate(userId, { ...body, prompt: sanitized });
    }

    if (path === '/ai/history' && method === 'GET') {
      return await AIEngineController.getHistory(userId);
    }

    if (path === '/ai/usage' && method === 'GET') {
      return await AIEngineController.getUserUsage(userId);
    }

    if (path.startsWith('/projects/') && path.endsWith('/save') && method === 'POST') {
      const projectId = path.split('/')[2];
      return await ProjectController.saveApp(userId, projectId, body);
    }

    if (path.startsWith('/projects/') && path.endsWith('/deploy') && method === 'POST') {
      const projectId = path.split('/')[2];
      return await deploymentService.deploy(projectId, body.environment);
    }

    throw new Error('Endpoint not found');
  } catch (err: any) {
    return { error: err.message };
  }
};
