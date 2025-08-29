import { z } from 'zod';
import { publicProcedure, router } from '../trpc';

export const interstitialRouter = router({
  requestGate: publicProcedure
    .mutation(({ ctx }) => {
      // Check if interstitial is required
      const gateStatus = ctx.interstitialGate.isInterstitialRequired(ctx.sessionId);
      
      return {
        required: gateStatus.required,
        reason: gateStatus.reason,
        minDurationSec: gateStatus.minDurationSec,
      };
    }),
    
  complete: publicProcedure
    .input(
      z.object({
        gateId: z.string(),
      })
    )
    .mutation(({ input, ctx }) => {
      // Mark interstitial as completed
      const result = ctx.interstitialGate.markInterstitialComplete(ctx.sessionId);
      
      return {
        unlockedPrompts: result.unlockedPrompts,
      };
    }),
});