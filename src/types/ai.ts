export type ModelProvider = 'openai' | 'anthropic' | 'google' | 'meta' | 'auto';

export type ModelKey = 
  | 'gpt-4o-mini'
  | 'gpt-4o'
  | 'claude-3-5-sonnet'
  | 'claude-3-haiku'
  | 'gemini-1.5-pro'
  | 'gemini-1.5-flash'
  | 'llama-3.1-405b';

export interface AIModel {
  id: string;
  name: string;
  provider: ModelProvider;
  modelKey: ModelKey;
  maxTokens: number;
  costPerMillionTokens: {
    input: number;
    output: number;
  };
  latencyMs: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  model?: ModelKey;
}

export interface ChatRequest {
  conversationId: string;
  messages: ChatMessage[];
  modelKey: ModelKey | 'auto';
  temperature: number;
  systemPrompt?: string;
}

export interface ChatResponse {
  streamId: string;
}

export interface TokenUsage {
  tokensIn: number;
  tokensOut: number;
  costUSD: number;
  latencyMs: number;
  timestamp?: Date;
}