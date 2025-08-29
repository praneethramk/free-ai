import { RateLimiter } from './redis';

// Security middleware
export class Security {
  // Rate limiting for chat endpoints
  static async checkChatRateLimit(
    identifier: string
  ): Promise<{ allowed: boolean; retryAfter?: number }> {
    const { limited, resetTime } = await RateLimiter.isRateLimited(
      `rate:chat:${identifier}`,
      10, // 10 requests
      60 * 1000 // per minute
    );
    
    if (limited) {
      const retryAfter = Math.ceil((resetTime - Date.now()) / 1000);
      return { allowed: false, retryAfter };
    }
    
    return { allowed: true };
  }
  
  // Rate limiting for ad endpoints
  static async checkAdRateLimit(
    identifier: string
  ): Promise<{ allowed: boolean; retryAfter?: number }> {
    const { limited, resetTime } = await RateLimiter.isRateLimited(
      `rate:ad:${identifier}`,
      100, // 100 requests
      60 * 1000 // per minute
    );
    
    if (limited) {
      const retryAfter = Math.ceil((resetTime - Date.now()) / 1000);
      return { allowed: false, retryAfter };
    }
    
    return { allowed: true };
  }
  
  // Basic PII scrubbing
  static scrubPII(text: string): string {
    // Email pattern
    text = text.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, '[EMAIL]');
    
    // Phone number pattern
    text = text.replace(
      /(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g,
      '[PHONE]'
    );
    
    // Credit card pattern (simplified)
    text = text.replace(/\b\d{4}[-.\s]?\d{4}[-.\s]?\d{4}[-.\s]?\d{4}\b/g, '[CARD]');
    
    return text;
  }
  
  // Content safety check (simplified)
  static isContentSafe(text: string): boolean {
    const unsafeKeywords = [
      'violence',
      'hate',
      'harassment',
      'explicit',
      'illegal',
    ];
    
    const lowerText = text.toLowerCase();
    return !unsafeKeywords.some(keyword => lowerText.includes(keyword));
  }
}