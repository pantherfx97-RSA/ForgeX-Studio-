
import { DatabaseSchema, initialSchema } from '../models/schema';
import { Project, ProjectFile, User, AIGeneration, DeploymentRecord, WaitlistEntry } from '../../types';
import { cryptoService } from './crypto.service';

class DatabaseService {
  private key = 'forgex_cloud_db';

  private getDB(): DatabaseSchema {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : initialSchema;
  }

  private saveDB(db: DatabaseSchema) {
    localStorage.setItem(this.key, JSON.stringify(db));
  }

  // Projects
  async findProjectsByUserId(userId: string): Promise<Project[]> {
    const db = this.getDB();
    return db.projects.filter(p => p.ownerId === userId);
  }

  async createProject(project: Project): Promise<Project> {
    const db = this.getDB();
    // Simulate encryption of sensitive project name/desc for transit storage
    const encryptedProject = {
      ...project,
      description: project.description ? cryptoService.encrypt(project.description) : ''
    };
    db.projects.push(encryptedProject as Project);
    this.saveDB(db);
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
    const db = this.getDB();
    const index = db.projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    db.projects[index] = { ...db.projects[index], ...updates, lastModified: new Date().toISOString() };
    this.saveDB(db);
    return db.projects[index];
  }

  // Files
  async saveFiles(files: ProjectFile[]): Promise<void> {
    const db = this.getDB();
    // In a real system, file contents would be encrypted at rest
    db.files.push(...files);
    this.saveDB(db);
  }

  async findFilesByProjectId(projectId: string): Promise<ProjectFile[]> {
    const db = this.getDB();
    return db.files.filter(f => f.projectId === projectId);
  }

  // Generations
  async saveGeneration(gen: AIGeneration): Promise<void> {
    const db = this.getDB();
    db.generations.push(gen);
    this.saveDB(db);
  }

  // Deployments
  async saveDeployment(dep: DeploymentRecord): Promise<void> {
    const db = this.getDB();
    db.deployments.push(dep);
    this.saveDB(db);
  }

  // Waitlist
  async saveWaitlistEntry(entry: WaitlistEntry): Promise<void> {
    const db = this.getDB();
    if (!db.waitlist) db.waitlist = [];
    db.waitlist.push(entry);
    this.saveDB(db);
  }
}

export const dbService = new DatabaseService();
