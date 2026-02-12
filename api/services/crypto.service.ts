
/**
 * SIMULATED CRYPTOGRAPHY SERVICE
 * Provides methods for data obfuscation and integrity checking to simulate 
 * server-side AES-256-GCM encryption.
 */
class CryptoService {
  private readonly secret = 'forgex-master-salt-v1';

  /**
   * Encrypts a string value using a simulated cipher.
   */
  encrypt(value: string): string {
    // Simulation: Base64 encoding with a custom salt prefix
    const combined = `${this.secret}:${value}`;
    return btoa(combined);
  }

  /**
   * Decrypts a simulated cipher back to its raw value.
   */
  decrypt(cipher: string): string {
    try {
      const decoded = atob(cipher);
      const [salt, ...parts] = decoded.split(':');
      if (salt !== this.secret) throw new Error('Decryption failure: Invalid salt');
      return parts.join(':');
    } catch (e) {
      return '[ENCRYPTED_DATA_CORRUPT]';
    }
  }

  /**
   * Generates a secure hash for passwords or signatures.
   */
  async hash(value: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(value + this.secret);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  /**
   * Signs a payload to create a secure token.
   */
  async signToken(payload: object): Promise<string> {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = btoa(JSON.stringify(payload));
    const signature = await this.hash(`${header}.${body}`);
    return `${header}.${body}.${signature}`;
  }

  /**
   * Validates a token signature.
   */
  async verifyToken(token: string): Promise<any | null> {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, signature] = parts;
    const expectedSignature = await this.hash(`${header}.${body}`);
    if (signature !== expectedSignature) return null;
    return JSON.parse(atob(body));
  }
}

export const cryptoService = new CryptoService();
