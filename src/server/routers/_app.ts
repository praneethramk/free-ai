import { router } from '../trpc';
import { chatRouter } from './chat';
import { usageRouter } from './usage';
import { adsRouter } from './ads';
import { interstitialRouter } from './interstitial';

export const appRouter = router({
  chat: chatRouter,
  usage: usageRouter,
  ads: adsRouter,
  interstitial: interstitialRouter,
});

export type AppRouter = typeof appRouter;