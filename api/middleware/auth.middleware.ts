
import { cryptoService } from '../services/crypto.service';

export interface AuthRequest {
  headers: Record<string, string>;
  user?: { id: string; role: string };
}

/**
 * Validates the authentication token with signature verification.
 */
export const authMiddleware = async (req: AuthRequest) => {
  // Check both lowercase and PascalCase for compatibility with different fetch implementations
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Unauthorized: No token provided');
  }

  const token = authHeader.split(' ')[1];
  
  // Verify JWT-like signature
  const decoded = await cryptoService.verifyToken(token);
  
  if (decoded && decoded.id) {
    req.user = { id: decoded.id, role: decoded.role || 'Developer' };
    return true;
  }

  throw new Error('Unauthorized: Invalid or expired security token');
};
