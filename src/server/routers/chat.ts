import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { ChatRequest, ChatResponse } from '@/types/ai';
import { ModelRouter } from '@/lib/modelRouter';

export const chatRouter = router({
  send: publicProcedure
    .input(
      z.object({
        conversationId: z.string(),
        messages: z.array(
          z.object({
            role: z.enum(['user', 'assistant', 'system']),
            content: z.string(),
          })
        ),
        modelKey: z.string(),
        temperature: z.number().min(0).max(2),
        systemPrompt: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }): Promise<ChatResponse> => {
      // Record the prompt
      ctx.interstitialGate.recordPrompt(ctx.sessionId);
      
      // Select model based on request
      const selectedModel = ModelRouter.selectModel(
        input.modelKey as any,
        input.messages.reduce((acc, msg) => acc + msg.content.length, 0)
      );
      
      // Simulate API call to AI provider
      console.log(`Sending request to ${selectedModel.provider}/${selectedModel.modelKey}`);
      
      // In a real implementation, we would:
      // 1. Call the AI provider API
      // 2. Stream the response
      // 3. Calculate token usage
      // 4. Record usage in token ledger
      
      // Simulate token usage
      const tokensIn = input.messages.reduce((acc, msg) => acc + msg.content.split(' ').length, 0);
      const tokensOut = tokensIn * 2; // Rough estimate
      const costUSD = (tokensIn + tokensOut) * 0.0001; // Simplified cost calculation
      const latencyMs = selectedModel.latencyMs + Math.random() * 50;
      
      ctx.tokenLedger.recordUsage(ctx.sessionId, {
        tokensIn,
        tokensOut,
        costUSD,
        latencyMs,
      });
      
      // Return stream ID for SSE
      return {
        streamId: `stream-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      };
    }),
    
  stream: publicProcedure
    .input(z.object({ streamId: z.string() }))
    .subscription(async function* ({ input }) {
      // Simulate streaming response
      const response = "This is a simulated streaming response from the AI model. In a real implementation, this would be a continuous stream of tokens.";
      const words = response.split(' ');
      
      for (const word of words) {
        yield word + ' ';
        // Simulate delay between tokens
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }),
});