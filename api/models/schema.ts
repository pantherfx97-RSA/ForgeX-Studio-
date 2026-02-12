
import { User, Project, ProjectFile, AIGeneration, DeploymentRecord, UsageStats, WaitlistEntry } from '../../types';

export interface DatabaseSchema {
  users: User[];
  projects: Project[];
  files: ProjectFile[];
  generations: AIGeneration[];
  deployments: DeploymentRecord[];
  usage: UsageStats[];
  waitlist: WaitlistEntry[];
}

export const initialSchema: DatabaseSchema = {
  users: [
    { id: 'u1', email: 'alex@dev.com', name: 'Alex Dev', role: 'Developer' }
  ],
  projects: [],
  files: [],
  generations: [],
  deployments: [],
  usage: [
    { userId: 'u1', totalGenerations: 0, tokensConsumed: 0, lastUsed: new Date().toISOString() }
  ],
  waitlist: []
};
