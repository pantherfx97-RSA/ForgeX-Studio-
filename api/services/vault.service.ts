
import { cryptoService } from './crypto.service';

interface VaultEntry {
  id: string;
  projectId?: string;
  keyName: string;
  encryptedValue: string;
  createdAt: string;
}

/**
 * SECURE VAULT SERVICE
 * Manages encrypted storage of sensitive API keys and environment variables.
 */
class VaultService {
  private storageKey = 'forgex_secure_vault';

  private getVault(): VaultEntry[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveVault(vault: VaultEntry[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(vault));
  }

  async storeSecret(projectId: string | undefined, name: string, value: string): Promise<void> {
    const vault = this.getVault();
    const encrypted = cryptoService.encrypt(value);
    
    vault.push({
      id: Math.random().toString(36).substr(2, 9),
      projectId,
      keyName: name,
      encryptedValue: encrypted,
      createdAt: new Date().toISOString()
    });
    
    this.saveVault(vault);
  }

  async getSecret(projectId: string, name: string): Promise<string | null> {
    const vault = this.getVault();
    const entry = vault.find(e => e.projectId === projectId && e.keyName === name);
    if (!entry) return null;
    return cryptoService.decrypt(entry.encryptedValue);
  }
}

export const vaultService = new VaultService();
