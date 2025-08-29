import { z } from 'zod';
import { publicProcedure, router } from '../trpc';

export const usageRouter = router({
  summary: publicProcedure
    .input(
      z.object({
        window: z.enum(['15m', '1h', '24h']),
      })
    )
    .query(({ input, ctx }) => {
      // Get usage based on window
      let minutes = 15;
      switch (input.window) {
        case '15m':
          minutes = 15;
          break;
        case '1h':
          minutes = 60;
          break;
        case '24h':
          minutes = 24 * 60;
          break;
      }
      
      const usage = ctx.tokenLedger.getUsageInWindow(ctx.sessionId, minutes);
      const bracket = ctx.tokenLedger.getUserBracket(ctx.sessionId);
      
      return {
        tokensIn: usage.tokensIn,
        tokensOut: usage.tokensOut,
        costUSD: usage.costUSD,
        bracket,
      };
    }),
});