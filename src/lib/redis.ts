import { Redis } from '@upstash/redis';

// Create Redis client
export const redis = new Redis({
  url: process.env.REDIS_URL || '',
  token: process.env.REDIS_TOKEN || '',
});

// Rate limiting utility
export class RateLimiter {
  static async isRateLimited(
    key: string,
    limit: number,
    windowMs: number
  ): Promise<{ limited: boolean; remaining: number; resetTime: number }> {
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // Remove old entries
    await redis.zremrangebyscore(key, 0, windowStart);
    
    // Get current count
    const currentCount = await redis.zcard(key);
    
    // Check if limit is exceeded
    if (currentCount >= limit) {
      const resetTime = (await redis.zrange(key, 0, 0, { withScores: true }))[1] as number;
      return {
        limited: true,
        remaining: 0,
        resetTime: resetTime + windowMs,
      };
    }
    
    // Add current request
    await redis.zadd(key, { score: now, member: now });
    await redis.expire(key, Math.ceil(windowMs / 1000));
    
    return {
      limited: false,
      remaining: limit - currentCount - 1,
      resetTime: now + windowMs,
    };
  }
}