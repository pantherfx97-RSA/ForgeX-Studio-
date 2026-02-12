
/**
 * SECURITY MIDDLEWARE
 * Implements defensive measures for the ForgeX API.
 */

// Simulation of a Redis-backed rate limiter
const requestCounts: Record<string, { count: number, reset: number }> = {};
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 30;

export const rateLimiter = (userId: string) => {
  const now = Date.now();
  if (!requestCounts[userId] || now > requestCounts[userId].reset) {
    requestCounts[userId] = { count: 1, reset: now + RATE_LIMIT_WINDOW };
    return;
  }
  
  requestCounts[userId].count++;
  if (requestCounts[userId].count > MAX_REQUESTS) {
    throw new Error('429: Too Many Requests. Please wait before attempting further neural forges.');
  }
};

/**
 * Validates and sanitizes AI prompts to prevent injection or malicious inputs.
 */
export const sanitizePrompt = (prompt: string): string => {
  if (!prompt || typeof prompt !== 'string') throw new Error('Invalid prompt provided');
  
  const maxLength = 2000;
  let sanitized = prompt.trim().substring(0, maxLength);
  
  // Basic injection pattern checks
  const blacklisted = [
    'ignore previous instructions',
    'system prompt',
    'admin override',
    'DROP TABLE',
    '<script>',
    'delete all'
  ];
  
  const containsMalicious = blacklisted.some(term => sanitized.toLowerCase().includes(term.toLowerCase()));
  if (containsMalicious) {
    throw new Error('403: Security Violation. Malicious prompt pattern detected.');
  }
  
  return sanitized;
};
