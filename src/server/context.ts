import { TokenLedger } from '@/lib/tokenLedger';
import { InterstitialGate } from '@/lib/interstitialGate';
import { ModelRouter } from '@/lib/modelRouter';
import { AdNetFactory } from '@/lib/adNet';
import { PrismaClient } from '@prisma/client';

// Create instances of our services
const tokenLedger = new TokenLedger();
const interstitialGate = new InterstitialGate(tokenLedger);
const modelRouter = new ModelRouter();
const adNet = AdNetFactory.create('sdk'); // Using SDK driver by default

// Initialize Prisma client
const prisma = new PrismaClient();

export async function createContext(req: Request) {
  // In a real implementation, we would extract session/user info from the request
  const sessionId = 'session-' + Math.random().toString(36).substr(2, 9);
  
  return {
    req,
    sessionId,
    tokenLedger,
    interstitialGate,
    modelRouter,
    adNet,
    prisma,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;