import { InterstitialGate } from '../lib/interstitialGate';
import { TokenLedger } from '../lib/tokenLedger';

describe('InterstitialGate', () => {
  let gate: InterstitialGate;
  let ledger: TokenLedger;
  const sessionId = 'test-session';

  beforeEach(() => {
    ledger = new TokenLedger();
    gate = new InterstitialGate(ledger);
  });

  describe('recordPrompt', () => {
    it('should increment prompt counter', () => {
      expect(gate.getPromptCount(sessionId)).toBe(0);
      gate.recordPrompt(sessionId);
      expect(gate.getPromptCount(sessionId)).toBe(1);
      gate.recordPrompt(sessionId);
      expect(gate.getPromptCount(sessionId)).toBe(2);
    });
  });

  describe('isInterstitialRequired', () => {
    it('should not require interstitial for low prompt count', () => {
      // Record fewer prompts than the threshold
      for (let i = 0; i < 5; i++) {
        gate.recordPrompt(sessionId);
      }

      const result = gate.isInterstitialRequired(sessionId);
      expect(result.required).toBe(false);
    });

    it('should require interstitial for high prompt count', () => {
      // Record more prompts than the threshold
      for (let i = 0; i < 15; i++) {
        gate.recordPrompt(sessionId);
      }

      const result = gate.isInterstitialRequired(sessionId);
      expect(result.required).toBe(true);
      expect(result.minDurationSec).toBeDefined();
    });
  });

  describe('markInterstitialComplete', () => {
    it('should reset prompt counter and return unlocked prompts', () => {
      // Record prompts
      for (let i = 0; i < 15; i++) {
        gate.recordPrompt(sessionId);
      }

      // Verify prompts recorded
      expect(gate.getPromptCount(sessionId)).toBe(15);

      // Complete interstitial
      const result = gate.markInterstitialComplete(sessionId);
      
      // Verify counter reset
      expect(gate.getPromptCount(sessionId)).toBe(0);
      expect(result.unlockedPrompts).toBe(5);
    });
  });
});