const request = require('supertest');
const { app } = require('../server');
const AlgorithmEngine = require('../src/core/AlgorithmEngine');
const EnergyOptimizer = require('../src/optimization/EnergyOptimizer');
const APIBooster = require('../src/api/APIBooster');

describe('Integration Tests', () => {
  let server;

  beforeAll(() => {
    // Start server for testing
    server = app.listen(0); // Use random port
  });

  afterAll(() => {
    if (server) {
      server.close();
    }
  });

  describe('API Endpoints', () => {
    describe('GET /api/health', () => {
      test('should return health status', async () => {
        const response = await request(app)
          .get('/api/health')
          .expect(200);

        expect(response.body).toHaveProperty('status', 'healthy');
        expect(response.body).toHaveProperty('timestamp');
        expect(response.body).toHaveProperty('uptime');
        expect(response.body).toHaveProperty('memory');
      });
    });

    describe('POST /api/generate', () => {
      test('should generate algorithm with default parameters', async () => {
        const response = await request(app)
          .post('/api/generate')
          .send({})
          .expect(200);

        expect(response.body).toHaveProperty('algorithm');
        expect(response.body).toHaveProperty('metadata');
        expect(response.body).toHaveProperty('cached', false);
        expect(response.body).toHaveProperty('timestamp');

        const { algorithm, metadata } = response.body;
        expect(algorithm).toHaveProperty('id');
        expect(algorithm).toHaveProperty('code');
        expect(algorithm).toHaveProperty('description');
        expect(metadata).toHaveProperty('type');
        expect(metadata).toHaveProperty('complexity');
      });

      test('should generate genetic algorithm', async () => {
        const response = await request(app)
          .post('/api/generate')
          .send({
            type: 'optimization',
            complexity: 'medium',
            parameters: { subtype: 'genetic' }
          })
          .expect(200);

        expect(response.body.algorithm.code).toContain('GeneticAlgorithm');
        expect(response.body.metadata.type).toBe('optimization');
      });

      test('should generate neural network', async () => {
        const response = await request(app)
          .post('/api/generate')
          .send({
            type: 'machine_learning',
            complexity: 'simple',
            parameters: { subtype: 'neural_network' }
          })
          .expect(200);

        expect(response.body.algorithm.code).toContain('NeuralNetwork');
        expect(response.body.metadata.type).toBe('machine_learning');
      });

      test('should apply energy optimization', async () => {
        const response = await request(app)
          .post('/api/generate')
          .send({
            type: 'optimization',
            complexity: 'medium',
            optimize: true
          })
          .expect(200);

        expect(response.body.metadata.optimized).toBe(true);
        expect(response.body.algorithm.energyEfficiency).toBeGreaterThan(0);
      });

      test('should handle invalid algorithm type', async () => {
        const response = await request(app)
          .post('/api/generate')
          .send({
            type: 'invalid_type',
            complexity: 'medium'
          })
          .expect(500);

        expect(response.body).toHaveProperty('error');
        expect(response.body.error).toContain('Failed to generate algorithm');
      });

      test('should cache results', async () => {
        const requestBody = {
          type: 'sorting',
          complexity: 'simple',
          parameters: { test: 'cache' }
        };

        // First request
        const response1 = await request(app)
          .post('/api/generate')
          .send(requestBody)
          .expect(200);

        expect(response1.body.cached).toBe(false);

        // Second request should be cached
        const response2 = await request(app)
          .post('/api/generate')
          .send(requestBody)
          .expect(200);

        expect(response2.body.cached).toBe(true);
      });
    });

    describe('POST /api/generate/batch', () => {
      test('should generate multiple algorithms', async () => {
        const response = await request(app)
          .post('/api/generate/batch')
          .send({
            requests: [
              { type: 'optimization', complexity: 'simple' },
              { type: 'sorting', complexity: 'medium' }
            ],
            optimize: true
          })
          .expect(200);

        expect(response.body).toHaveProperty('results');
        expect(response.body).toHaveProperty('summary');
        expect(Array.isArray(response.body.results)).toBe(true);
        expect(response.body.results).toHaveLength(2);

        const { summary } = response.body;
        expect(summary.total).toBe(2);
        expect(summary.successful).toBe(2);
        expect(summary.failed).toBe(0);
      });

      test('should handle mixed success/failure in batch', async () => {
        const response = await request(app)
          .post('/api/generate/batch')
          .send({
            requests: [
              { type: 'optimization', complexity: 'simple' },
              { type: 'invalid_type', complexity: 'medium' }
            ]
          })
          .expect(200);

        expect(response.body.summary.total).toBe(2);
        expect(response.body.summary.successful).toBe(1);
        expect(response.body.summary.failed).toBe(1);

        const results = response.body.results;
        expect(results[0].success).toBe(true);
        expect(results[1].success).toBe(false);
        expect(results[1]).toHaveProperty('error');
      });

      test('should handle empty requests array', async () => {
        const response = await request(app)
          .post('/api/generate/batch')
          .send({
            requests: []
          })
          .expect(400);

        expect(response.body).toHaveProperty('error');
        expect(response.body.error).toContain('Invalid requests array');
      });
    });
  });

  describe('Component Integration', () => {
    test('should integrate AlgorithmEngine with EnergyOptimizer', async () => {
      const engine = new AlgorithmEngine();
      const optimizer = new EnergyOptimizer();

      const algorithm = await engine.generate({
        type: 'optimization',
        complexity: 'medium'
      });

      const optimized = await optimizer.optimize(algorithm);

      expect(optimized.energyEfficiency).toBeGreaterThanOrEqual(algorithm.energyEfficiency);
      expect(optimized.metadata.optimizationLevel).toBe('energy_optimized');
      expect(optimized.metadata).toHaveProperty('appliedStrategies');
    });

    test('should integrate EnergyOptimizer with APIBooster', async () => {
      const engine = new AlgorithmEngine();
      const optimizer = new EnergyOptimizer();
      const booster = new APIBooster();

      const algorithm = await engine.generate({
        type: 'machine_learning',
        complexity: 'medium'
      });

      const optimized = await optimizer.optimize(algorithm);
      const boosted = await booster.enhance(optimized);

      expect(boosted.performance).toBeGreaterThan(algorithm.performance);
      expect(boosted.metadata.optimizationLevel).toBe('energy_optimized');
      expect(boosted.metadata.apiBoosterEnabled).toBe(true);
    });

    test('should handle full pipeline integration', async () => {
      const response = await request(app)
        .post('/api/generate')
        .send({
          type: 'graph',
          complexity: 'complex',
          optimize: true
        })
        .expect(200);

      const { algorithm, metadata } = response.body;

      // Should have gone through full pipeline
      expect(metadata.optimized).toBe(true);
      expect(algorithm.energyEfficiency).toBeGreaterThan(0);
      expect(algorithm.performance).toBeGreaterThan(0);
      
      // Should have optimization metadata
      expect(metadata).toHaveProperty('performance');
      expect(metadata).toHaveProperty('energyEfficiency');
    });
  });

  describe('Error Handling', () => {
    test('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/generate')
        .send('invalid json')
        .expect(400);
    });

    test('should handle missing content-type', async () => {
      const response = await request(app)
        .post('/api/generate')
        .send('type=optimization')
        .expect(200); // Express should handle this gracefully
    });

    test('should handle server errors gracefully', async () => {
      // This test would require mocking internal components to force an error
      // For now, we'll test the error response format
      const response = await request(app)
        .post('/api/generate')
        .send({
          type: 'invalid_type'
        })
        .expect(500);

      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('Performance', () => {
    test('should respond within reasonable time', async () => {
      const startTime = Date.now();
      
      const response = await request(app)
        .post('/api/generate')
        .send({
          type: 'sorting',
          complexity: 'simple'
        })
        .expect(200);

      const responseTime = Date.now() - startTime;
      
      // Should respond within 5 seconds for simple algorithms
      expect(responseTime).toBeLessThan(5000);
    });

    test('should handle concurrent requests', async () => {
      const requests = Array(5).fill().map((_, i) => 
        request(app)
          .post('/api/generate')
          .send({
            type: 'optimization',
            complexity: 'simple',
            parameters: { test: `concurrent_${i}` }
          })
      );

      const responses = await Promise.all(requests);
      
      responses.forEach(response => {
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('algorithm');
      });
    });
  });

  describe('Rate Limiting', () => {
    test('should apply rate limiting to API endpoints', async () => {
      // Make multiple rapid requests
      const requests = Array(10).fill().map(() => 
        request(app)
          .post('/api/generate')
          .send({ type: 'optimization', complexity: 'simple' })
      );

      const responses = await Promise.allSettled(requests);
      
      // Some requests should succeed
      const successful = responses.filter(r => r.status === 'fulfilled' && r.value.status === 200);
      expect(successful.length).toBeGreaterThan(0);
      
      // Rate limiting headers should be present
      if (successful.length > 0) {
        const response = successful[0].value;
        expect(response.headers).toHaveProperty('ratelimit-limit');
      }
    });
  });

  describe('Static File Serving', () => {
    test('should serve the main HTML file', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.headers['content-type']).toContain('text/html');
      expect(response.text).toContain('Advanced Algorithm Generator');
    });

    test('should handle 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/non-existent-route')
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Not found');
      expect(response.body).toHaveProperty('path', '/non-existent-route');
    });
  });

  describe('CORS and Security', () => {
    test('should include CORS headers', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.headers).toHaveProperty('access-control-allow-origin');
    });

    test('should include security headers', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      // Helmet should add security headers
      expect(response.headers).toHaveProperty('x-content-type-options');
      expect(response.headers).toHaveProperty('x-frame-options');
    });
  });
});