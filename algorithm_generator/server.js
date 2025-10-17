const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');
const { createServer } = require('http');
const { Server } = require('socket.io');

const AlgorithmEngine = require('./src/core/AlgorithmEngine');
const EnergyOptimizer = require('./src/optimization/EnergyOptimizer');
const APIBooster = require('./src/api/APIBooster');
const CacheManager = require('./src/cache/CacheManager');
const RateLimiter = require('./src/middleware/RateLimiter');

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Initialize core components
const algorithmEngine = new AlgorithmEngine();
const energyOptimizer = new EnergyOptimizer();
const apiBooster = new APIBooster();
const cacheManager = new CacheManager();
const rateLimiter = new RateLimiter();

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Rate limiting
app.use('/api', rateLimiter.middleware());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// Generate algorithm endpoint
app.post('/api/generate', async (req, res) => {
  try {
    const { type, complexity, parameters, optimize } = req.body;
    
    // Check cache first
    const cacheKey = `algo_${type}_${complexity}_${JSON.stringify(parameters)}`;
    const cached = await cacheManager.get(cacheKey);
    
    if (cached) {
      return res.json({
        ...cached,
        cached: true,
        timestamp: new Date().toISOString()
      });
    }

    // Generate algorithm
    let algorithm = await algorithmEngine.generate({
      type: type || 'optimization',
      complexity: complexity || 'medium',
      parameters: parameters || {}
    });

    // Apply energy optimization if requested
    if (optimize !== false) {
      algorithm = await energyOptimizer.optimize(algorithm);
    }

    // Apply API boosting
    algorithm = await apiBooster.enhance(algorithm);

    const result = {
      algorithm,
      metadata: {
        type,
        complexity,
        parameters,
        optimized: optimize !== false,
        performance: algorithm.performance,
        energyEfficiency: algorithm.energyEfficiency
      },
      cached: false,
      timestamp: new Date().toISOString()
    };

    // Cache the result
    await cacheManager.set(cacheKey, result, 3600); // 1 hour cache

    res.json(result);
  } catch (error) {
    console.error('Algorithm generation error:', error);
    res.status(500).json({
      error: 'Failed to generate algorithm',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Batch generation endpoint
app.post('/api/generate/batch', async (req, res) => {
  try {
    const { requests, optimize = true } = req.body;
    
    if (!Array.isArray(requests) || requests.length === 0) {
      return res.status(400).json({ error: 'Invalid requests array' });
    }

    const results = await Promise.all(
      requests.map(async (request, index) => {
        try {
          const algorithm = await algorithmEngine.generate(request);
          const optimized = optimize ? await energyOptimizer.optimize(algorithm) : algorithm;
          const enhanced = await apiBooster.enhance(optimized);
          
          return {
            index,
            success: true,
            algorithm: enhanced,
            metadata: {
              ...request,
              optimized: optimize,
              performance: enhanced.performance,
              energyEfficiency: enhanced.energyEfficiency
            }
          };
        } catch (error) {
          return {
            index,
            success: false,
            error: error.message
          };
        }
      })
    );

    res.json({
      results,
      summary: {
        total: requests.length,
        successful: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Batch generation error:', error);
    res.status(500).json({
      error: 'Failed to process batch generation',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Real-time algorithm streaming
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('generate_stream', async (data) => {
    try {
      const { type, complexity, parameters, streamUpdates } = data;
      
      // Start generation process
      socket.emit('generation_started', { id: socket.id });

      const algorithm = await algorithmEngine.generateWithProgress({
        type,
        complexity,
        parameters,
        onProgress: (progress) => {
          if (streamUpdates) {
            socket.emit('generation_progress', progress);
          }
        }
      });

      const optimized = await energyOptimizer.optimize(algorithm);
      const enhanced = await apiBooster.enhance(optimized);

      socket.emit('generation_complete', {
        algorithm: enhanced,
        metadata: {
          type,
          complexity,
          parameters,
          performance: enhanced.performance,
          energyEfficiency: enhanced.energyEfficiency
        }
      });
    } catch (error) {
      socket.emit('generation_error', { error: error.message });
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Serve the web interface
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    path: req.path,
    timestamp: new Date().toISOString()
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Advanced Algorithm Generator running on port ${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}`);
  console.log(`🔌 API: http://localhost:${PORT}/api`);
  console.log(`⚡ WebSocket: ws://localhost:${PORT}`);
});

module.exports = { app, server, io };