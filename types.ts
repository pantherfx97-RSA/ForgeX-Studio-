
export type UserRole = 'Admin' | 'Developer' | 'Viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  role: string;
  signupDate: string;
}

export type ProjectStatus = 'Draft' | 'Deployed' | 'Building' | 'Failed';

export type BuilderMode = 'Full App' | 'Frontend' | 'Backend' | 'Database Schema';

export type AgentType = 'architect' | 'coder' | 'debugger' | 'security';

export interface SecurityVulnerability {
  severity: 'low' | 'medium' | 'high' | 'critical';
  file: string;
  issue: string;
  recommendation: string;
}

export interface Agent {
  id: AgentType;
  name: string;
  role: string;
  description: string;
  color: string;
  icon: any;
}

export interface ProjectFile {
  id: string;
  projectId: string;
  path: string;
  content: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  status: ProjectStatus;
  createdAt: string;
  lastModified: string;
  techStack: string[];
  isSecure?: boolean;
}

export interface AIGeneration {
  id: string;
  projectId?: string;
  prompt: string;
  agentId: AgentType;
  summary: string;
  timestamp: string;
  mode: BuilderMode;
  output: GeneratedApp;
}

export interface UsageStats {
  userId: string;
  totalGenerations: number;
  tokensConsumed: number;
  lastUsed: string;
}

export interface DeploymentRecord {
  id: string;
  projectId: string;
  environment: 'Development' | 'Production';
  status: 'Success' | 'Failed' | 'Deploying';
  logs: string[];
  timestamp: string;
}

export interface GeneratedApp {
  id: string;
  projectName: string;
  architectureSummary: string;
  mode: BuilderMode;
  agentId: AgentType;
  timestamp: number;
  files: { path: string; content: string }[];
  isSecure: boolean;
  vulnerabilities?: SecurityVulnerability[];
}
