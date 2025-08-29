import { TokenLedger } from './tokenLedger';

export class InterstitialGate {
  private promptCounters: Map<string, number> = new Map();
  private gateHistory: Map<string, Date> = new Map();
  private tokenLedger: TokenLedger;

  constructor(tokenLedger: TokenLedger) {
    this.tokenLedger = tokenLedger;
  }

  // Record a prompt sent by user
  recordPrompt(sessionId: string): void {
    const currentCount = this.promptCounters.get(sessionId) || 0;
    this.promptCounters.set(sessionId, currentCount + 1);
  }

  // Check if interstitial is required
  isInterstitialRequired(sessionId: string): {
    required: boolean;
    reason?: string;
    minDurationSec?: number;
  } {
    const promptCount = this.promptCounters.get(sessionId) || 0;
    const lastGate = this.gateHistory.get(sessionId);
    
    // Determine cadence based on user bracket
    const userBracket = this.tokenLedger.getUserBracket(sessionId);
    let cadence = 12; // Default cadence
    
    if (userBracket === 'heavy') {
      cadence = 8; // More frequent for heavy users
    } else if (userBracket === 'medium') {
      cadence = 10;
    }
    
    // Add some randomness to reduce predictability
    const randomizedCadence = cadence + Math.floor(Math.random() * 5) - 2;
    
    // Check if enough prompts have been sent
    if (promptCount < randomizedCadence) {
      return { required: false };
    }
    
    // Check if user has seen gate recently (cooldown)
    if (lastGate) {
      const minutesSinceLastGate = (Date.now() - lastGate.getTime()) / (1000 * 60);
      if (minutesSinceLastGate < 5) { // 5 minute cooldown
        return { required: false };
      }
    }
    
    return {
      required: true,
      reason: `User has sent ${promptCount} prompts (threshold: ${randomizedCadence})`,
      minDurationSec: userBracket === 'heavy' ? 30 : 15, // Longer for heavy users
    };
  }

  // Mark interstitial as completed
  markInterstitialComplete(sessionId: string): { unlockedPrompts: number } {
    // Reset prompt counter
    this.promptCounters.set(sessionId, 0);
    
    // Record gate time
    this.gateHistory.set(sessionId, new Date());
    
    // Return number of prompts unlocked (could be configurable)
    return { unlockedPrompts: 5 };
  }

  // Get current prompt count for session
  getPromptCount(sessionId: string): number {
    return this.promptCounters.get(sessionId) || 0;
  }
}