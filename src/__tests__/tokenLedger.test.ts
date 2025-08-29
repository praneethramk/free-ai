import { TokenLedger } from '../lib/tokenLedger';

describe('TokenLedger', () => {
  let ledger: TokenLedger;
  const sessionId = 'test-session';

  beforeEach(() => {
    ledger = new TokenLedger();
  });

  describe('recordUsage', () => {
    it('should record token usage for a session', () => {
      const usage = {
        tokensIn: 100,
        tokensOut: 200,
        costUSD: 0.003,
        latencyMs: 200,
      };

      ledger.recordUsage(sessionId, usage);
      const sessionUsage = ledger.getSessionUsage(sessionId);

      expect(sessionUsage.tokensIn).toBe(100);
      expect(sessionUsage.tokensOut).toBe(200);
      expect(sessionUsage.costUSD).toBe(0.003);
      expect(sessionUsage.latencyMs).toBe(200);
    });
  });

  describe('getSessionUsage', () => {
    it('should return zero usage for a new session', () => {
      const usage = ledger.getSessionUsage('new-session');
      expect(usage.tokensIn).toBe(0);
      expect(usage.tokensOut).toBe(0);
      expect(usage.costUSD).toBe(0);
      expect(usage.latencyMs).toBe(0);
    });

    it('should return aggregated usage for a session with multiple records', () => {
      ledger.recordUsage(sessionId, {
        tokensIn: 100,
        tokensOut: 200,
        costUSD: 0.003,
        latencyMs: 200,
      });

      ledger.recordUsage(sessionId, {
        tokensIn: 50,
        tokensOut: 100,
        costUSD: 0.0015,
        latencyMs: 100,
      });

      const usage = ledger.getSessionUsage(sessionId);
      expect(usage.tokensIn).toBe(150);
      expect(usage.tokensOut).toBe(300);
      expect(usage.costUSD).toBe(0.0045);
      expect(usage.latencyMs).toBe(300);
    });
  });

  describe('isHeavyUser', () => {
    it('should return false for light usage', () => {
      ledger.recordUsage(sessionId, {
        tokensIn: 1000,
        tokensOut: 2000,
        costUSD: 0.03,
        latencyMs: 200,
      });

      expect(ledger.isHeavyUser(sessionId)).toBe(false);
    });

    it('should return true for heavy usage', () => {
      ledger.recordUsage(sessionId, {
        tokensIn: 30000,
        tokensOut: 30000,
        costUSD: 0.6,
        latencyMs: 200,
      });

      expect(ledger.isHeavyUser(sessionId)).toBe(true);
    });
  });

  describe('getUserBracket', () => {
    it('should return light for low usage', () => {
      ledger.recordUsage(sessionId, {
        tokensIn: 1000,
        tokensOut: 2000,
        costUSD: 0.03,
        latencyMs: 200,
      });

      expect(ledger.getUserBracket(sessionId)).toBe('light');
    });

    it('should return heavy for high usage', () => {
      ledger.recordUsage(sessionId, {
        tokensIn: 100000,
        tokensOut: 100000,
        costUSD: 2.5,
        latencyMs: 200,
      });

      expect(ledger.getUserBracket(sessionId)).toBe('heavy');
    });
  });
});