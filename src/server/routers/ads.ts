import { z } from 'zod';
import { publicProcedure, router } from '../trpc';

export const adsRouter = router({
  getSlot: publicProcedure
    .input(
      z.object({
        slot: z.enum(['leaderboard', 'sidebar', 'inline', 'interstitial']),
        size: z.string(),
        context: z.record(z.any()).optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        // Initialize ad network if not already done
        // In a real implementation, this would be done at app startup
        if (!(ctx.adNet as any).initialized) {
          await ctx.adNet.init(
            process.env.AD_SDK_PUBLISHER_ID || 'default-pub-id',
            process.env.AD_SDK_PUBLIC_KEY || 'default-pub-key'
          );
        }
        
        // Enhanced context with user information
        const userContext = {
          size: input.size,
          ...input.context,
          // Add user-specific information for targeting
          userBracket: ctx.tokenLedger.getUserBracket(ctx.sessionId),
          sessionUsage: ctx.tokenLedger.getSessionUsage(ctx.sessionId),
          isHeavyUser: ctx.tokenLedger.isHeavyUser(ctx.sessionId),
        };
        
        // Request ad from network with enhanced context
        const ad = await ctx.adNet.request(input.slot, userContext);
        
        return {
          creativeHtml: ad.creativeHtml,
          creativeUrl: ad.creativeUrl,
          clickUrl: ad.clickUrl,
          campaignId: ad.campaignId,
          ttlSec: ad.ttlSec,
        };
      } catch (error) {
        console.error('Ad request failed:', error);
        
        // Return fallback ad (house ad) with token usage information
        const sessionUsage = ctx.tokenLedger.getSessionUsage(ctx.sessionId);
        const userBracket = ctx.tokenLedger.getUserBracket(ctx.sessionId);
        
        return {
          creativeHtml: `
            <div class="house-ad p-2">
              <div class="font-bold mb-1">Support Free AI Access</div>
              <div class="text-sm">Your usage: ${sessionUsage.tokensIn + sessionUsage.tokensOut} tokens (${userBracket} user)</div>
              <div class="text-xs mt-1">This platform is ad-supported to keep AI free</div>
            </div>
          `,
          campaignId: 'house-ad',
          ttlSec: 60,
        };
      }
    }),
    
  event: publicProcedure
    .input(
      z.object({
        slot: z.enum(['leaderboard', 'sidebar', 'inline', 'interstitial']),
        type: z.enum([
          'impression',
          'viewable',
          'quartile25',
          'quartile50',
          'quartile75',
          'complete',
          'click'
        ]),
        campaignId: z.string().optional(),
        meta: z.record(z.any()).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Track ad events with session information
      const sessionUsage = ctx.tokenLedger.getSessionUsage(ctx.sessionId);
      const userBracket = ctx.tokenLedger.getUserBracket(ctx.sessionId);
      
      console.log(`Ad event: ${input.slot} - ${input.type}`, {
        campaignId: input.campaignId,
        sessionId: ctx.sessionId,
        userBracket,
        sessionUsage,
        ...input.meta
      });
      
      // In a real implementation, we would:
      // 1. Record the event in the database
      // 2. Send tracking pixels/beacons
      // 3. Update analytics
      
      // Store ad event in database
      try {
        await ctx.prisma.adEvent.create({
          data: {
            sessionId: ctx.sessionId,
            slot: input.slot,
            type: input.type,
            campaignId: input.campaignId,
            metadata: {
              userBracket,
              sessionUsage,
              ...input.meta
            },
          },
        });
      } catch (error) {
        console.error('Failed to record ad event:', error);
      }
      
      return { ok: true };
    }),
});