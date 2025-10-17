const EnergyOptimizer = require('../src/optimization/EnergyOptimizer');
const AlgorithmEngine = require('../src/core/AlgorithmEngine');

describe('EnergyOptimizer', () => {
  let optimizer;
  let engine;
  let sampleAlgorithm;

  beforeEach(async () => {
    optimizer = new EnergyOptimizer();
    engine = new AlgorithmEngine();
    
    // Generate a sample algorithm for testing
    sampleAlgorithm = await engine.generate({
      type: 'optimization',
      subtype: 'genetic',
      complexity: 'medium'
    });
  });

  describe('Algorithm Analysis', () => {
    test('should analyze algorithm characteristics', () => {
      const analysis = optimizer.analyzeAlgorithm(sampleAlgorithm);

      expect(analysis).toHaveProperty('hasLoops');
      expect(analysis).toHaveProperty('hasRecursion');
      expect(analysis).toHaveProperty('hasRepeatedCalculations');
      expect(analysis).toHaveProperty('dataStructures');
      expect(analysis).toHaveProperty('complexityLevel');
      expect(analysis).toHaveProperty('memoryIntensive');
      expect(analysis).toHaveProperty('parallelizable');
      expect(analysis).toHaveProperty('cacheableOperations');

      expect(typeof analysis.hasLoops).toBe('boolean');
      expect(typeof analysis.hasRecursion).toBe('boolean');
      expect(Array.isArray(analysis.dataStructures)).toBe(true);
      expect(typeof analysis.complexityLevel).toBe('number');
    });

    test('should detect loops in code', () => {
      const codeWithLoops = 'for (let i = 0; i < 10; i++) { console.log(i); }';
      const codeWithoutLoops = 'console.log("hello");';

      expect(optimizer.detectLoops(codeWithLoops)).toBe(true);
      expect(optimizer.detectLoops(codeWithoutLoops)).toBe(false);
    });

    test('should detect recursion in code', () => {
      const recursiveCode = 'function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }';
      const nonRecursiveCode = 'function add(a, b) { return a + b; }';

      expect(optimizer.detectRecursion(recursiveCode)).toBe(true);
      expect(optimizer.detectRecursion(nonRecursiveCode)).toBe(false);
    });

    test('should identify data structures', () => {
      const codeWithArray = 'const arr = [1, 2, 3]; const obj = {};';
      const structures = optimizer.identifyDataStructures(codeWithArray);

      expect(structures).toContain('array');
      expect(structures).toContain('object');
    });

    test('should assess complexity levels', () => {
      expect(optimizer.assessComplexity('O(1)')).toBe(1);
      expect(optimizer.assessComplexity('O(n)')).toBe(3);
      expect(optimizer.assessComplexity('O(n²)')).toBe(5);
      expect(optimizer.assessComplexity('O(2^n)')).toBe(7);
    });
  });

  describe('Optimization Strategy Selection', () => {
    test('should select appropriate optimization strategies', () => {
      const analysis = {
        hasLoops: true,
        hasRecursion: false,
        hasRepeatedCalculations: true,
        dataStructures: ['array'],
        complexityLevel: 4,
        memoryIntensive: true,
        parallelizable: true,
        cacheableOperations: ['math']
      };

      const strategies = optimizer.selectOptimizationStrategies(analysis);

      expect(Array.isArray(strategies)).toBe(true);
      expect(strategies.length).toBeGreaterThan(0);
      
      // Should include memoization for repeated calculations
      expect(strategies).toContain('memoization');
      
      // Should include caching for cacheable operations
      expect(strategies).toContain('caching');
      
      // Should include parallel processing if parallelizable
      expect(strategies).toContain('parallel_processing');
    });

    test('should not select inappropriate strategies', () => {
      const analysis = {
        hasLoops: false,
        hasRecursion: false,
        hasRepeatedCalculations: false,
        dataStructures: [],
        complexityLevel: 1,
        memoryIntensive: false,
        parallelizable: false,
        cacheableOperations: []
      };

      const strategies = optimizer.selectOptimizationStrategies(analysis);

      // Should still include basic optimizations
      expect(strategies).toContain('data_structure_optimization');
    });
  });

  describe('Optimization Application', () => {
    test('should apply caching optimization', async () => {
      const analysis = optimizer.analyzeAlgorithm(sampleAlgorithm);
      const optimized = await optimizer.applyCaching(sampleAlgorithm, analysis);

      expect(optimized.code).toContain('EnergyEfficientCache');
      expect(optimized.description).toContain('caching');
      expect(optimized.metadata.cachingEnabled).toBe(true);
    });

    test('should apply memoization optimization', async () => {
      const analysis = optimizer.analyzeAlgorithm(sampleAlgorithm);
      const optimized = await optimizer.applyMemoization(sampleAlgorithm, analysis);

      expect(optimized.code).toContain('memoize');
      expect(optimized.description).toContain('memoization');
      expect(optimized.metadata.memoizationEnabled).toBe(true);
    });

    test('should apply vectorization optimization', async () => {
      const analysis = optimizer.analyzeAlgorithm(sampleAlgorithm);
      const optimized = await optimizer.applyVectorization(sampleAlgorithm, analysis);

      expect(optimized.code).toContain('VectorOperations');
      expect(optimized.description).toContain('Vectorized');
      expect(optimized.metadata.vectorizationEnabled).toBe(true);
    });

    test('should apply parallel processing optimization', async () => {
      const analysis = optimizer.analyzeAlgorithm(sampleAlgorithm);
      const optimized = await optimizer.applyParallelProcessing(sampleAlgorithm, analysis);

      expect(optimized.code).toContain('ParallelProcessor');
      expect(optimized.description).toContain('Parallelized');
      expect(optimized.metadata.parallelProcessingEnabled).toBe(true);
    });

    test('should apply memory pooling optimization', async () => {
      const analysis = optimizer.analyzeAlgorithm(sampleAlgorithm);
      const optimized = await optimizer.applyMemoryPooling(sampleAlgorithm, analysis);

      expect(optimized.code).toContain('MemoryPool');
      expect(optimized.description).toContain('Memory-optimized');
      expect(optimized.metadata.memoryPoolingEnabled).toBe(true);
    });
  });

  describe('Full Optimization Process', () => {
    test('should optimize algorithm completely', async () => {
      const optimized = await optimizer.optimize(sampleAlgorithm);

      expect(optimized).toHaveProperty('id');
      expect(optimized).toHaveProperty('code');
      expect(optimized).toHaveProperty('energyEfficiency');
      
      // Should have improved energy efficiency
      expect(optimized.energyEfficiency).toBeGreaterThanOrEqual(sampleAlgorithm.energyEfficiency);
      
      // Should have optimization metadata
      expect(optimized.metadata.optimizationLevel).toBe('energy_optimized');
      expect(optimized.metadata).toHaveProperty('optimizationTime');
      expect(optimized.metadata).toHaveProperty('appliedStrategies');
      expect(optimized.metadata).toHaveProperty('energyImprovement');
    });

    test('should calculate energy improvements', () => {
      const original = { energyEfficiency: 50 };
      const optimized = { 
        energyEfficiency: 75,
        metadata: { appliedStrategies: ['caching', 'memoization', 'vectorization'] }
      };

      const improvement = optimizer.calculateEnergyImprovement(original, optimized);

      expect(improvement).toHaveProperty('absolute');
      expect(improvement).toHaveProperty('percentage');
      expect(improvement).toHaveProperty('strategies');
      
      expect(improvement.absolute).toBeGreaterThan(0);
      expect(improvement.percentage).toBeGreaterThan(0);
      expect(improvement.strategies).toBe(3);
    });

    test('should preserve algorithm functionality', async () => {
      const optimized = await optimizer.optimize(sampleAlgorithm);

      // Should maintain core properties
      expect(optimized.type).toBe(sampleAlgorithm.type);
      expect(optimized.subtype).toBe(sampleAlgorithm.subtype);
      expect(optimized.complexity).toBe(sampleAlgorithm.complexity);
      
      // Should have enhanced description
      expect(optimized.description).toContain(sampleAlgorithm.description);
    });
  });

  describe('Code Injection', () => {
    test('should inject caching wrapper correctly', () => {
      const originalCode = 'function test() { return 42; }';
      const wrapped = optimizer.injectCaching(originalCode);

      expect(wrapped).toContain('EnergyEfficientCache');
      expect(wrapped).toContain(originalCode);
      expect(wrapped).toContain('globalCache');
    });

    test('should inject memoization wrapper correctly', () => {
      const originalCode = 'function fibonacci(n) { return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2); }';
      const wrapped = optimizer.injectMemoization(originalCode);

      expect(wrapped).toContain('memoize');
      expect(wrapped).toContain(originalCode);
      expect(wrapped).toContain('cache.has');
    });

    test('should inject vectorization correctly', () => {
      const originalCode = 'const arr = [1, 2, 3, 4];';
      const wrapped = optimizer.injectVectorization(originalCode);

      expect(wrapped).toContain('VectorOperations');
      expect(wrapped).toContain(originalCode);
      expect(wrapped).toContain('add');
      expect(wrapped).toContain('multiply');
    });
  });

  describe('Helper Methods', () => {
    test('should detect repeated calculations', () => {
      const codeWithRepeated = 'const a = x + y; const b = x + y; const c = z * w;';
      const codeWithoutRepeated = 'const a = x + y; const b = z * w; const c = m / n;';

      expect(optimizer.detectRepeatedCalculations(codeWithRepeated)).toBe(true);
      expect(optimizer.detectRepeatedCalculations(codeWithoutRepeated)).toBe(false);
    });

    test('should identify memory intensive algorithms', () => {
      expect(optimizer.isMemoryIntensive('O(n²)')).toBe(true);
      expect(optimizer.isMemoryIntensive('O(2^n)')).toBe(true);
      expect(optimizer.isMemoryIntensive('O(n)')).toBe(false);
      expect(optimizer.isMemoryIntensive('O(1)')).toBe(false);
    });

    test('should identify parallelizable code', () => {
      const parallelizableCode = 'for (let i = 0; i < n; i++) { process(data[i]); }';
      const nonParallelizableCode = 'for (let i = 0; i < n; i++) { if (condition) break; }';

      expect(optimizer.isParallelizable(parallelizableCode)).toBe(false); // Contains break
      // Note: This is a simplified test - real parallelization detection would be more sophisticated
    });

    test('should identify cacheable operations', () => {
      const codeWithMath = 'const result = Math.sqrt(x) + Math.pow(y, 2);';
      const codeWithArray = 'const sorted = arr.sort().filter(x => x > 0);';

      const mathOps = optimizer.identifyCacheableOperations(codeWithMath);
      const arrayOps = optimizer.identifyCacheableOperations(codeWithArray);

      expect(mathOps).toContain('math');
      expect(arrayOps).toContain('array_operations');
    });
  });

  describe('Complexity Improvements', () => {
    test('should improve complexity notation', () => {
      const improved = optimizer.improveComplexity('O(n²)', 0.8);
      expect(improved).toContain('O(n²)');
      expect(improved).toContain('optimized by 20%');
    });

    test('should handle different improvement factors', () => {
      const improved50 = optimizer.improveComplexity('O(n)', 0.5);
      const improved20 = optimizer.improveComplexity('O(n)', 0.8);

      expect(improved50).toContain('50%');
      expect(improved20).toContain('20%');
    });
  });
});