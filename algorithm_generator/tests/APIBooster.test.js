const APIBooster = require('../src/api/APIBooster');
const AlgorithmEngine = require('../src/core/AlgorithmEngine');

describe('APIBooster', () => {
  let booster;
  let engine;
  let sampleAlgorithm;

  beforeEach(async () => {
    booster = new APIBooster();
    engine = new AlgorithmEngine();
    
    // Generate a sample algorithm for testing
    sampleAlgorithm = await engine.generate({
      type: 'optimization',
      subtype: 'genetic',
      complexity: 'medium'
    });
  });

  describe('Enhancement Process', () => {
    test('should enhance algorithm with all boost strategies', async () => {
      const enhanced = await booster.enhance(sampleAlgorithm);

      expect(enhanced).toHaveProperty('id');
      expect(enhanced).toHaveProperty('code');
      expect(enhanced).toHaveProperty('performance');
      
      // Should have improved performance
      expect(enhanced.performance).toBeGreaterThan(sampleAlgorithm.performance);
      
      // Should have API booster metadata
      expect(enhanced.metadata.apiBoosterEnabled).toBe(true);
      expect(enhanced.metadata).toHaveProperty('boostingTime');
      expect(enhanced.metadata).toHaveProperty('appliedBoosts');
      
      // Should have applied all boost strategies
      expect(enhanced.metadata.appliedBoosts).toContain('response_optimization');
      expect(enhanced.metadata.appliedBoosts).toContain('payload_compression');
      expect(enhanced.metadata.appliedBoosts).toContain('performance_injection');
    });

    test('should preserve original algorithm properties', async () => {
      const enhanced = await booster.enhance(sampleAlgorithm);

      expect(enhanced.type).toBe(sampleAlgorithm.type);
      expect(enhanced.subtype).toBe(sampleAlgorithm.subtype);
      expect(enhanced.complexity).toBe(sampleAlgorithm.complexity);
      expect(enhanced.id).toBe(sampleAlgorithm.id);
    });
  });

  describe('Response Optimization', () => {
    test('should apply response optimization', async () => {
      const optimized = await booster.optimizeResponse(sampleAlgorithm);

      expect(optimized.code).toContain('ResponseOptimizer');
      expect(optimized.code).toContain('optimizePayload');
      expect(optimized.code).toContain('removeUnnecessaryFields');
      expect(optimized.description).toContain('response optimization');
    });

    test('should include compression features', async () => {
      const optimized = await booster.optimizeResponse(sampleAlgorithm);

      expect(optimized.code).toContain('compressNestedObjects');
      expect(optimized.code).toContain('transformDataStructure');
      expect(optimized.code).toContain('generateETag');
    });
  });

  describe('Payload Compression', () => {
    test('should apply payload compression', async () => {
      const compressed = await booster.compressPayload(sampleAlgorithm);

      expect(compressed.code).toContain('PayloadCompressor');
      expect(compressed.code).toContain('compressionAlgorithms');
      expect(compressed.code).toContain('lz77Compress');
      expect(compressed.code).toContain('huffmanCompress');
      expect(compressed.description).toContain('payload compression');
    });

    test('should include multiple compression algorithms', async () => {
      const compressed = await booster.compressPayload(sampleAlgorithm);

      expect(compressed.code).toContain('lz77');
      expect(compressed.code).toContain('huffman');
      expect(compressed.code).toContain('rle');
      expect(compressed.code).toContain('delta');
    });

    test('should include auto-selection of best algorithm', async () => {
      const compressed = await booster.compressPayload(sampleAlgorithm);

      expect(compressed.code).toContain('selectBestAlgorithm');
      expect(compressed.code).toContain('algorithm === \'auto\'');
    });
  });

  describe('Code Minification', () => {
    test('should minify code', async () => {
      const testAlgorithm = {
        ...sampleAlgorithm,
        code: `
        // This is a comment
        function test() {
          /* Block comment */
          const x = 1;    // Another comment
          return x;
        }
        `
      };

      const minified = await booster.minifyCode(testAlgorithm);

      expect(minified.code.length).toBeLessThan(testAlgorithm.code.length);
      expect(minified.code).not.toContain('// This is a comment');
      expect(minified.code).not.toContain('/* Block comment */');
      expect(minified.metadata.minified).toBe(true);
      expect(minified.metadata).toHaveProperty('originalSize');
      expect(minified.metadata).toHaveProperty('minifiedSize');
      expect(minified.metadata).toHaveProperty('compressionRatio');
    });

    test('should calculate compression ratio', async () => {
      const testAlgorithm = {
        ...sampleAlgorithm,
        code: 'function test() {\n  // Comment\n  return 42;\n}'
      };

      const minified = await booster.minifyCode(testAlgorithm);

      expect(minified.metadata.compressionRatio).toBeGreaterThan(0);
      expect(minified.metadata.originalSize).toBeGreaterThan(minified.metadata.minifiedSize);
    });
  });

  describe('Performance Enhancement Injection', () => {
    test('should inject performance monitoring', async () => {
      const enhanced = await booster.injectPerformanceEnhancements(sampleAlgorithm);

      expect(enhanced.code).toContain('PerformanceMonitor');
      expect(enhanced.code).toContain('measurePerformance');
      expect(enhanced.code).toContain('getMemoryUsage');
      expect(enhanced.code).toContain('checkThresholds');
    });

    test('should include performance metrics tracking', async () => {
      const enhanced = await booster.injectPerformanceEnhancements(sampleAlgorithm);

      expect(enhanced.code).toContain('executionTime');
      expect(enhanced.code).toContain('memoryUsage');
      expect(enhanced.code).toContain('cpuUsage');
      expect(enhanced.code).toContain('throughput');
    });

    test('should include adaptive thresholds', async () => {
      const enhanced = await booster.injectPerformanceEnhancements(sampleAlgorithm);

      expect(enhanced.code).toContain('thresholds');
      expect(enhanced.code).toContain('maxExecutionTime');
      expect(enhanced.code).toContain('maxMemoryUsage');
    });
  });

  describe('API Acceleration', () => {
    test('should apply API acceleration', async () => {
      const accelerated = await booster.accelerateAPI(sampleAlgorithm);

      expect(accelerated.code).toContain('APIAccelerator');
      expect(accelerated.code).toContain('accelerateRequest');
      expect(accelerated.code).toContain('BatchProcessor');
      expect(accelerated.code).toContain('ConnectionPool');
      expect(accelerated.code).toContain('RateLimiter');
    });

    test('should include caching mechanisms', async () => {
      const accelerated = await booster.accelerateAPI(sampleAlgorithm);

      expect(accelerated.code).toContain('responseCache');
      expect(accelerated.code).toContain('generateCacheKey');
      expect(accelerated.code).toContain('cacheTTL');
    });

    test('should include request optimization', async () => {
      const accelerated = await booster.accelerateAPI(sampleAlgorithm);

      expect(accelerated.code).toContain('optimizeRequest');
      expect(accelerated.code).toContain('compressData');
      expect(accelerated.code).toContain('performanceHints');
    });

    test('should include batch processing', async () => {
      const accelerated = await booster.accelerateAPI(sampleAlgorithm);

      expect(accelerated.code).toContain('addToBatch');
      expect(accelerated.code).toContain('processBatch');
      expect(accelerated.code).toContain('batchTimeout');
    });

    test('should include connection pooling', async () => {
      const accelerated = await booster.accelerateAPI(sampleAlgorithm);

      expect(accelerated.code).toContain('acquire');
      expect(accelerated.code).toContain('release');
      expect(accelerated.code).toContain('maxConnections');
    });
  });

  describe('API Acceleration Wrapper', () => {
    test('should wrap algorithm with acceleration', () => {
      const wrapped = booster.wrapWithAPIAcceleration(sampleAlgorithm);

      expect(wrapped.code).toContain('AcceleratedAlgorithm');
      expect(wrapped.code).toContain('execute');
      expect(wrapped.code).toContain('getPerformanceStats');
      expect(wrapped.code).toContain('configure');
    });

    test('should include original algorithm code', () => {
      const wrapped = booster.wrapWithAPIAcceleration(sampleAlgorithm);

      expect(wrapped.code).toContain(sampleAlgorithm.code);
      expect(wrapped.code).toContain('originalAlgorithm');
    });

    test('should include performance monitoring integration', () => {
      const wrapped = booster.wrapWithAPIAcceleration(sampleAlgorithm);

      expect(wrapped.code).toContain('performanceMonitor.measurePerformance');
      expect(wrapped.code).toContain('acceleratedResponse.performance');
    });

    test('should include configuration options', () => {
      const wrapped = booster.wrapWithAPIAcceleration(sampleAlgorithm);

      expect(wrapped.code).toContain('compressionEnabled');
      expect(wrapped.code).toContain('cachingEnabled');
      expect(wrapped.code).toContain('configure');
    });
  });

  describe('Optimization Flags', () => {
    test('should have correct optimization flags', () => {
      expect(booster.optimizations.compression).toBe(true);
      expect(booster.optimizations.minification).toBe(true);
      expect(booster.optimizations.bundling).toBe(true);
      expect(booster.optimizations.lazy_loading).toBe(true);
      expect(booster.optimizations.prefetching).toBe(true);
      expect(booster.optimizations.response_streaming).toBe(true);
      expect(booster.optimizations.request_batching).toBe(true);
      expect(booster.optimizations.connection_pooling).toBe(true);
    });
  });

  describe('Performance Metrics', () => {
    test('should initialize performance metrics', () => {
      expect(booster.performanceMetrics).toHaveProperty('responseTime');
      expect(booster.performanceMetrics).toHaveProperty('throughput');
      expect(booster.performanceMetrics).toHaveProperty('errorRate');
      expect(booster.performanceMetrics).toHaveProperty('cacheHitRate');
      
      expect(Array.isArray(booster.performanceMetrics.responseTime)).toBe(true);
      expect(typeof booster.performanceMetrics.throughput).toBe('number');
      expect(typeof booster.performanceMetrics.errorRate).toBe('number');
      expect(typeof booster.performanceMetrics.cacheHitRate).toBe('number');
    });
  });

  describe('Boost Strategies', () => {
    test('should have all required boost strategies', () => {
      const expectedStrategies = [
        'response_optimization',
        'payload_compression',
        'code_minification',
        'performance_injection',
        'api_acceleration',
        'bandwidth_optimization',
        'latency_reduction',
        'throughput_enhancement'
      ];

      expectedStrategies.forEach(strategy => {
        expect(booster.boostStrategies).toHaveProperty(strategy);
        expect(typeof booster.boostStrategies[strategy]).toBe('function');
      });
    });

    test('should apply bandwidth optimization', async () => {
      const optimized = await booster.optimizeBandwidth(sampleAlgorithm);

      expect(optimized.metadata.bandwidthOptimized).toBe(true);
      expect(optimized.metadata.compressionEnabled).toBe(true);
      expect(optimized.metadata.streamingEnabled).toBe(true);
    });

    test('should apply latency reduction', async () => {
      const optimized = await booster.reduceLatency(sampleAlgorithm);

      expect(optimized.metadata.latencyOptimized).toBe(true);
      expect(optimized.metadata.prefetchingEnabled).toBe(true);
      expect(optimized.metadata.connectionPooling).toBe(true);
    });

    test('should apply throughput enhancement', async () => {
      const optimized = await booster.enhanceThroughput(sampleAlgorithm);

      expect(optimized.metadata.throughputEnhanced).toBe(true);
      expect(optimized.metadata.batchProcessing).toBe(true);
      expect(optimized.metadata.parallelExecution).toBe(true);
    });
  });

  describe('Integration', () => {
    test('should work with different algorithm types', async () => {
      const sortingAlgorithm = await engine.generate({
        type: 'sorting',
        subtype: 'quick_sort',
        complexity: 'simple'
      });

      const enhanced = await booster.enhance(sortingAlgorithm);

      expect(enhanced.metadata.apiBoosterEnabled).toBe(true);
      expect(enhanced.performance).toBeGreaterThan(sortingAlgorithm.performance);
    });

    test('should maintain algorithm integrity', async () => {
      const enhanced = await booster.enhance(sampleAlgorithm);

      // Core properties should be maintained
      expect(enhanced.type).toBe(sampleAlgorithm.type);
      expect(enhanced.subtype).toBe(sampleAlgorithm.subtype);
      expect(enhanced.timeComplexity).toBe(sampleAlgorithm.timeComplexity);
      expect(enhanced.spaceComplexity).toBe(sampleAlgorithm.spaceComplexity);
    });
  });
});