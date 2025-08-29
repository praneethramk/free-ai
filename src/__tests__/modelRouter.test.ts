import { ModelRouter } from '../lib/modelRouter';

describe('ModelRouter', () => {
  describe('selectModel', () => {
    it('should return the specified model when not auto', () => {
      const model = ModelRouter.selectModel('gpt-4o-mini', 1000);
      expect(model.modelKey).toBe('gpt-4o-mini');
    });

    it('should return the cheapest model when auto and no constraints', () => {
      const model = ModelRouter.selectModel('auto', 1000);
      expect(model).toBeDefined();
      // The cheapest model should be Gemini Flash or GPT-4o Mini
      expect(['gemini-1.5-flash', 'gpt-4o-mini']).toContain(model.modelKey);
    });

    it('should filter models based on context length', () => {
      // This test assumes all our models support large context
      const model = ModelRouter.selectModel('auto', 1000000);
      expect(model).toBeDefined();
    });
  });

  describe('getAllModels', () => {
    it('should return all available models', () => {
      const models = ModelRouter.getAllModels();
      expect(models.length).toBeGreaterThan(0);
      expect(models.some(m => m.modelKey === 'gpt-4o-mini')).toBeTruthy();
    });
  });

  describe('getModelByKey', () => {
    it('should return a model when it exists', () => {
      const model = ModelRouter.getModelByKey('gpt-4o-mini');
      expect(model).toBeDefined();
      expect(model?.modelKey).toBe('gpt-4o-mini');
    });

    it('should return undefined when model does not exist', () => {
      const model = ModelRouter.getModelByKey('non-existent-model' as any);
      expect(model).toBeUndefined();
    });
  });
});