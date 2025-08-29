import { TokenUsage } from '@/types/ai';

export class TokenLedger {
  private ledger: Map<string, TokenUsage[]> = new Map();

  // Record token usage for a session
  recordUsage(sessionId: string, usage: TokenUsage): void {
    if (!this.ledger.has(sessionId)) {
      this.ledger.set(sessionId, []);
    }
    
    // Add timestamp to usage
    const usageWithTimestamp = {
      ...usage,
      timestamp: new Date(),
    };
    
    this.ledger.get(sessionId)!.push(usageWithTimestamp);
  }

  // Get total usage for a session
  getSessionUsage(sessionId: string): TokenUsage & { requestCount: number } {
    const usages = this.ledger.get(sessionId) || [];
    
    const total = usages.reduce(
      (total, usage) => ({
        tokensIn: total.tokensIn + usage.tokensIn,
        tokensOut: total.tokensOut + usage.tokensOut,
        costUSD: total.costUSD + usage.costUSD,
        latencyMs: total.latencyMs + usage.latencyMs,
      }),
      { tokensIn: 0, tokensOut: 0, costUSD: 0, latencyMs: 0 }
    );
    
    return {
      ...total,
      requestCount: usages.length,
    };
  }

  // Get usage for the last N minutes
  getUsageInWindow(sessionId: string, minutes: number): TokenUsage & { requestCount: number } {
    const usages = this.ledger.get(sessionId) || [];
    const cutoffTime = new Date(Date.now() - minutes * 60 * 1000);
    
    const recentUsages = usages.filter(usage => {
      return usage.timestamp && usage.timestamp >= cutoffTime;
    });
    
    const total = recentUsages.reduce(
      (total, usage) => ({
        tokensIn: total.tokensIn + usage.tokensIn,
        tokensOut: total.tokensOut + usage.tokensOut,
        costUSD: total.costUSD + usage.costUSD,
        latencyMs: total.latencyMs + usage.latencyMs,
      }),
      { tokensIn: 0, tokensOut: 0, costUSD: 0, latencyMs: 0 }
    );
    
    return {
      ...total,
      requestCount: recentUsages.length,
    };
  }

  // Determine if user is a heavy user
  isHeavyUser(sessionId: string): boolean {
    // Check usage in last 15 minutes
    const recentUsage = this.getUsageInWindow(sessionId, 15);
    
    // Thresholds for heavy user (these would be configurable in a real app)
    const tokenThreshold = 50000; // 50K tokens in 15 minutes
    const costThreshold = 0.5; // $0.50 in 15 minutes
    const requestThreshold = 20; // 20 requests in 15 minutes
    
    return (
      recentUsage.tokensIn + recentUsage.tokensOut > tokenThreshold ||
      recentUsage.costUSD > costThreshold ||
      recentUsage.requestCount > requestThreshold
    );
  }

  // Get user bracket based on usage
  getUserBracket(sessionId: string): 'light' | 'medium' | 'heavy' {
    const usage24h = this.getUsageInWindow(sessionId, 24 * 60);
    const usage15m = this.getUsageInWindow(sessionId, 15);
    
    // Heavy user: High usage in both windows
    if (
      (usage24h.tokensIn + usage24h.tokensOut > 200000 || usage24h.costUSD > 2.0 || usage24h.requestCount > 50) &&
      (usage15m.tokensIn + usage15m.tokensOut > 50000 || usage15m.costUSD > 0.5 || usage15m.requestCount > 20)
    ) {
      return 'heavy';
    }
    
    // Medium user: Moderate usage
    if (
      (usage24h.tokensIn + usage24h.tokensOut > 50000 || usage24h.costUSD > 0.5 || usage24h.requestCount > 10) ||
      (usage15m.tokensIn + usage15m.tokensOut > 10000 || usage15m.costUSD > 0.1 || usage15m.requestCount > 5)
    ) {
      return 'medium';
    }
    
    // Light user: Low usage
    return 'light';
  }
  
  // Get detailed usage report
  getUsageReport(sessionId: string): {
    total: TokenUsage & { requestCount: number };
    last15m: TokenUsage & { requestCount: number };
    last24h: TokenUsage & { requestCount: number };
    bracket: 'light' | 'medium' | 'heavy';
  } {
    return {
      total: this.getSessionUsage(sessionId),
      last15m: this.getUsageInWindow(sessionId, 15),
      last24h: this.getUsageInWindow(sessionId, 24 * 60),
      bracket: this.getUserBracket(sessionId),
    };
  }
}