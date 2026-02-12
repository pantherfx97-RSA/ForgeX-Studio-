
import { dbService } from './db.service';
import { initialSchema } from '../models/schema';

class UsageService {
  private key = 'forgex_cloud_db';

  private getDB() {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : initialSchema;
  }

  private saveDB(db: any) {
    localStorage.setItem(this.key, JSON.stringify(db));
  }

  async trackUsage(userId: string, tokens: number = 1000) {
    const db = this.getDB();
    let stats = db.usage.find((u: any) => u.userId === userId);
    
    if (!stats) {
      stats = { userId, totalGenerations: 0, tokensConsumed: 0, lastUsed: new Date().toISOString() };
      db.usage.push(stats);
    }

    stats.totalGenerations += 1;
    stats.tokensConsumed += tokens;
    stats.lastUsed = new Date().toISOString();

    this.saveDB(db);
    return stats;
  }

  async getUsage(userId: string) {
    const db = this.getDB();
    return db.usage.find((u: any) => u.userId === userId) || { userId, totalGenerations: 0, tokensConsumed: 0 };
  }
}

export const usageService = new UsageService();
