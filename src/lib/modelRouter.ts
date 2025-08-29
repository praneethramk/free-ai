import { ModelProvider, ModelKey, AIModel } from '@/types/ai';

// Define available models
const MODELS: AIModel[] = [
  {
    id: 'openai-gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'openai',
    modelKey: 'gpt-4o-mini',
    maxTokens: 128000,
    costPerMillionTokens: {
      input: 0.15,
      output: 0.60,
    },
    latencyMs: 200,
  },
  {
    id: 'openai-gpt-4o',
    name: 'GPT-4o',
    provider: 'openai',
    modelKey: 'gpt-4o',
    maxTokens: 128000,
    costPerMillionTokens: {
      input: 5.0,
      output: 15.0,
    },
    latencyMs: 300,
  },
  {
    id: 'anthropic-claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'anthropic',
    modelKey: 'claude-3-5-sonnet',
    maxTokens: 200000,
    costPerMillionTokens: {
      input: 3.0,
      output: 15.0,
    },
    latencyMs: 350,
  },
  {
    id: 'anthropic-claude-3-haiku',
    name: 'Claude 3 Haiku',
    provider: 'anthropic',
    modelKey: 'claude-3-haiku',
    maxTokens: 200000,
    costPerMillionTokens: {
      input: 0.25,
      output: 1.25,
    },
    latencyMs: 150,
  },
  {
    id: 'google-gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'google',
    modelKey: 'gemini-1.5-pro',
    maxTokens: 1000000,
    costPerMillionTokens: {
      input: 1.25,
      output: 5.0,
    },
    latencyMs: 400,
  },
  {
    id: 'google-gemini-1.5-flash',
    name: 'Gemini 1.5 Flash',
    provider: 'google',
    modelKey: 'gemini-1.5-flash',
    maxTokens: 1000000,
    costPerMillionTokens: {
      input: 0.075,
      output: 0.30,
    },
    latencyMs: 100,
  },
  {
    id: 'meta-llama-3.1-405b',
    name: 'Llama 3.1 405B',
    provider: 'meta',
    modelKey: 'llama-3.1-405b',
    maxTokens: 131072,
    costPerMillionTokens: {
      input: 1.0,
      output: 3.0,
    },
    latencyMs: 500,
  },
];

// Policy configuration
const POLICY = {
  latencySLO: 300, // ms
  costCeiling: 5.0, // USD per million tokens
  maxContext: 128000, // tokens
};

export class ModelRouter {
  static selectModel(
    modelKey: ModelKey | 'auto',
    contextLength: number,
    priority: 'cost' | 'speed' | 'quality' = 'cost'
  ): AIModel {
    // If specific model is requested, return it
    if (modelKey !== 'auto') {
      const model = MODELS.find(m => m.modelKey === modelKey);
      if (model) return model;
    }

    // Filter models based on policy
    let candidates = MODELS.filter(model => {
      return (
        model.latencyMs <= POLICY.latencySLO &&
        model.costPerMillionTokens.input <= POLICY.costCeiling &&
        model.maxTokens >= contextLength
      );
    });

    // Sort by priority
    if (priority === 'cost') {
      candidates.sort((a, b) => a.costPerMillionTokens.input - b.costPerMillionTokens.input);
    } else if (priority === 'speed') {
      candidates.sort((a, b) => a.latencyMs - b.latencyMs);
    } else {
      // quality - for now we'll sort by provider reputation
      const providerRanking: Record<ModelProvider, number> = {
        'anthropic': 1,
        'openai': 2,
        'google': 3,
        'meta': 4,
        'auto': 5,
      };
      candidates.sort((a, b) => providerRanking[a.provider] - providerRanking[b.provider]);
    }

    // Return the best candidate or fallback to the cheapest model
    return candidates[0] || MODELS[0];
  }

  static getAllModels(): AIModel[] {
    return [...MODELS];
  }

  static getModelByKey(modelKey: ModelKey): AIModel | undefined {
    return MODELS.find(m => m.modelKey === modelKey);
  }
}