const AlgorithmEngine = require('../src/core/AlgorithmEngine');

describe('AlgorithmEngine', () => {
  let engine;

  beforeEach(() => {
    engine = new AlgorithmEngine();
  });

  describe('Algorithm Generation', () => {
    test('should generate genetic algorithm', async () => {
      const result = await engine.generate({
        type: 'optimization',
        subtype: 'genetic',
        complexity: 'medium'
      });

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('code');
      expect(result).toHaveProperty('description');
      expect(result.type).toBe('optimization');
      expect(result.subtype).toBe('genetic');
      expect(result.code).toContain('GeneticAlgorithm');
    });

    test('should generate neural network', async () => {
      const result = await engine.generate({
        type: 'machine_learning',
        subtype: 'neural_network',
        complexity: 'simple'
      });

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('code');
      expect(result.type).toBe('machine_learning');
      expect(result.subtype).toBe('neural_network');
      expect(result.code).toContain('NeuralNetwork');
    });

    test('should generate quick sort', async () => {
      const result = await engine.generate({
        type: 'sorting',
        subtype: 'quick_sort',
        complexity: 'medium'
      });

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('code');
      expect(result.type).toBe('sorting');
      expect(result.subtype).toBe('quick_sort');
      expect(result.code).toContain('QuickSort');
    });

    test('should auto-select subtype when not specified', async () => {
      const result = await engine.generate({
        type: 'optimization',
        complexity: 'simple'
      });

      expect(result).toHaveProperty('subtype');
      expect(result.subtype).toBeDefined();
    });

    test('should handle invalid algorithm type', async () => {
      await expect(engine.generate({
        type: 'invalid_type',
        complexity: 'medium'
      })).rejects.toThrow('Unknown algorithm type: invalid_type');
    });
  });

  describe('Complexity Levels', () => {
    test('should handle different complexity levels', async () => {
      const complexities = ['simple', 'medium', 'complex', 'extreme'];
      
      for (const complexity of complexities) {
        const result = await engine.generate({
          type: 'optimization',
          complexity
        });

        expect(result.complexity).toBe(complexity);
        expect(result.parameters).toHaveProperty('iterations');
        expect(result.parameters).toHaveProperty('depth');
        expect(result.parameters).toHaveProperty('features');
      }
    });

    test('should have different parameters for different complexities', async () => {
      const simple = await engine.generate({
        type: 'optimization',
        complexity: 'simple'
      });

      const complex = await engine.generate({
        type: 'optimization',
        complexity: 'complex'
      });

      expect(complex.parameters.iterations).toBeGreaterThan(simple.parameters.iterations);
      expect(complex.parameters.features).toBeGreaterThan(simple.parameters.features);
    });
  });

  describe('Performance Calculations', () => {
    test('should calculate performance score', async () => {
      const result = await engine.generate({
        type: 'optimization',
        complexity: 'medium'
      });

      expect(result.performance).toBeGreaterThan(0);
      expect(result.performance).toBeLessThanOrEqual(100);
    });

    test('should calculate energy efficiency', async () => {
      const result = await engine.generate({
        type: 'optimization',
        complexity: 'medium'
      });

      expect(result.energyEfficiency).toBeGreaterThan(0);
      expect(result.energyEfficiency).toBeLessThanOrEqual(100);
    });

    test('should include time and space complexity', async () => {
      const result = await engine.generate({
        type: 'sorting',
        complexity: 'medium'
      });

      expect(result.timeComplexity).toBeDefined();
      expect(result.spaceComplexity).toBeDefined();
      expect(typeof result.timeComplexity).toBe('string');
      expect(typeof result.spaceComplexity).toBe('string');
    });
  });

  describe('Progress Tracking', () => {
    test('should support progress tracking', async () => {
      const progressUpdates = [];
      
      const result = await engine.generateWithProgress({
        type: 'optimization',
        complexity: 'simple',
        onProgress: (progress) => {
          progressUpdates.push(progress);
        }
      });

      expect(progressUpdates.length).toBeGreaterThan(0);
      expect(progressUpdates[progressUpdates.length - 1].progress).toBe(100);
      expect(result).toHaveProperty('id');
    });
  });

  describe('Metadata', () => {
    test('should include comprehensive metadata', async () => {
      const result = await engine.generate({
        type: 'optimization',
        complexity: 'medium'
      });

      expect(result.metadata).toHaveProperty('generationTime');
      expect(result.metadata).toHaveProperty('optimizationLevel');
      expect(result.metadata).toHaveProperty('version');
      expect(result.metadata.generationTime).toBeGreaterThan(0);
    });

    test('should include timestamp', async () => {
      const result = await engine.generate({
        type: 'optimization',
        complexity: 'simple'
      });

      expect(result.timestamp).toBeDefined();
      expect(new Date(result.timestamp)).toBeInstanceOf(Date);
    });
  });

  describe('Subtype Selection', () => {
    test('should select optimal subtype based on parameters', () => {
      const subtypes = ['genetic', 'simulated_annealing', 'particle_swarm'];
      const parameters = { dataSize: 15000, precision: 'high' };
      
      const selected = engine.selectOptimalSubtype('optimization', subtypes, parameters);
      
      expect(subtypes).toContain(selected);
    });

    test('should calculate subtype scores', () => {
      const score1 = engine.calculateSubtypeScore('optimization', 'genetic', { precision: 'high' });
      const score2 = engine.calculateSubtypeScore('optimization', 'quick_sort', { dataSize: 15000 });
      
      expect(typeof score1).toBe('number');
      expect(typeof score2).toBe('number');
      expect(score1).toBeGreaterThan(0);
      expect(score2).toBeGreaterThan(0);
    });
  });

  describe('Complexity Assessment', () => {
    test('should assess complexity levels correctly', () => {
      expect(engine.assessComplexity('O(1)')).toBe(1);
      expect(engine.assessComplexity('O(n)')).toBe(3);
      expect(engine.assessComplexity('O(n²)')).toBe(5);
      expect(engine.assessComplexity('O(2^n)')).toBe(7);
    });

    test('should handle unknown complexity', () => {
      expect(engine.assessComplexity('O(unknown)')).toBe(3);
    });
  });

  describe('Complexity Penalties', () => {
    test('should calculate complexity penalties', () => {
      expect(engine.getComplexityPenalty('O(1)')).toBe(0);
      expect(engine.getComplexityPenalty('O(n)')).toBe(10);
      expect(engine.getComplexityPenalty('O(n²)')).toBe(25);
      expect(engine.getComplexityPenalty('O(2^n)')).toBe(50);
    });
  });
});

describe('Algorithm Code Generation', () => {
  let engine;

  beforeEach(() => {
    engine = new AlgorithmEngine();
  });

  test('should generate valid JavaScript code', async () => {
    const result = await engine.generate({
      type: 'optimization',
      subtype: 'genetic',
      complexity: 'simple'
    });

    // Basic syntax checks
    expect(result.code).toContain('class');
    expect(result.code).toContain('constructor');
    expect(result.code).toContain('function');
    
    // Should not have syntax errors (basic check)
    expect(() => {
      new Function(result.code);
    }).not.toThrow();
  });

  test('should include algorithm-specific methods', async () => {
    const genetic = await engine.generate({
      type: 'optimization',
      subtype: 'genetic',
      complexity: 'simple'
    });

    expect(genetic.code).toContain('evolve');
    expect(genetic.code).toContain('selection');
    expect(genetic.code).toContain('crossover');
    expect(genetic.code).toContain('mutate');

    const neural = await engine.generate({
      type: 'machine_learning',
      subtype: 'neural_network',
      complexity: 'simple'
    });

    expect(neural.code).toContain('forward');
    expect(neural.code).toContain('backward');
    expect(neural.code).toContain('train');
  });

  test('should include performance tracking features', async () => {
    const result = await engine.generate({
      type: 'sorting',
      subtype: 'quick_sort',
      complexity: 'medium'
    });

    expect(result.code).toContain('comparisons');
    expect(result.code).toContain('swaps');
    expect(result.code).toContain('getStatistics');
  });
});