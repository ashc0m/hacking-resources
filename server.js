/**
 * Algorithm Energy Generator Server
 * Main server with comprehensive error handling and API endpoints
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');
const { performance } = require('perf_hooks');

// Import our modules
const AlgorithmGenerator = require('./algorithms/core-generator');
const EnergyOptimizer = require('./algorithms/energy-optimizer');
const APIBooster = require('./algorithms/api-booster');

class AlgorithmEnergyServer {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;
        
        // Initialize components
        this.algorithmGenerator = new AlgorithmGenerator();
        this.energyOptimizer = new EnergyOptimizer();
        this.apiBooster = new APIBooster();
        
        // Performance monitoring
        this.performanceMetrics = {
            totalRequests: 0,
            successfulRequests: 0,
            failedRequests: 0,
            averageResponseTime: 0,
            errorCounts: new Map()
        };
        
        this.setupMiddleware();
        this.setupRoutes();
        this.setupErrorHandling();
        this.startPerformanceMonitoring();
    }

    /**
     * Setup middleware
     */
    setupMiddleware() {
        // Security middleware
        this.app.use(helmet({
            contentSecurityPolicy: {
                directives: {
                    defaultSrc: ["'self'"],
                    styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
                    scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
                    fontSrc: ["'self'", "https://cdnjs.cloudflare.com"],
                    imgSrc: ["'self'", "data:", "https:"],
                    connectSrc: ["'self'"]
                }
            }
        }));

        // CORS configuration
        this.app.use(cors({
            origin: process.env.NODE_ENV === 'production' ? 
                ['https://yourdomain.com'] : 
                ['http://localhost:3000', 'http://127.0.0.1:3000'],
            credentials: true,
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
            allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
        }));

        // Compression
        this.app.use(compression());

        // Body parsing
        this.app.use(express.json({ limit: '10mb' }));
        this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

        // Static files
        this.app.use(express.static(path.join(__dirname, 'public')));

        // Request logging
        this.app.use((req, res, next) => {
            req.startTime = performance.now();
            console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
            next();
        });

        // Rate limiting
        this.app.use(this.rateLimiter());
    }

    /**
     * Simple rate limiter
     */
    rateLimiter() {
        const requests = new Map();
        const WINDOW_SIZE = 60000; // 1 minute
        const MAX_REQUESTS = 100;

        return (req, res, next) => {
            const clientId = req.ip || req.connection.remoteAddress;
            const now = Date.now();
            
            if (!requests.has(clientId)) {
                requests.set(clientId, { count: 1, resetTime: now + WINDOW_SIZE });
                return next();
            }

            const clientData = requests.get(clientId);
            
            if (now > clientData.resetTime) {
                clientData.count = 1;
                clientData.resetTime = now + WINDOW_SIZE;
                return next();
            }

            if (clientData.count >= MAX_REQUESTS) {
                return res.status(429).json({
                    error: 'Too many requests',
                    message: 'Rate limit exceeded. Please try again later.',
                    retryAfter: Math.ceil((clientData.resetTime - now) / 1000)
                });
            }

            clientData.count++;
            next();
        };
    }

    /**
     * Setup routes
     */
    setupRoutes() {
        // Health check
        this.app.get('/health', (req, res) => {
            res.json({
                status: 'healthy',
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                memory: process.memoryUsage(),
                performance: this.performanceMetrics
            });
        });

        // API status
        this.app.get('/api/status', (req, res) => {
            try {
                const status = {
                    server: 'running',
                    energy: this.energyOptimizer.getEnergyStatus(),
                    apiBooster: this.apiBooster.getStatus(),
                    performance: this.performanceMetrics,
                    timestamp: new Date().toISOString()
                };
                
                res.json(status);
            } catch (error) {
                this.handleError(res, error, 'Failed to get status');
            }
        });

        // Generate algorithm
        this.app.post('/api/generate', async (req, res) => {
            const startTime = performance.now();
            
            try {
                const { type, dataSize, optimizationLevel, energyLevel } = req.body;
                
                // Validate input
                if (!type || !dataSize) {
                    return res.status(400).json({
                        error: 'Invalid input',
                        message: 'Type and dataSize are required'
                    });
                }

                if (dataSize < 1 || dataSize > 1000000) {
                    return res.status(400).json({
                        error: 'Invalid data size',
                        message: 'Data size must be between 1 and 1,000,000'
                    });
                }

                // Check energy level
                if (energyLevel < 10) {
                    return res.status(400).json({
                        error: 'Insufficient energy',
                        message: 'Energy level too low to generate algorithm'
                    });
                }

                let result;
                
                // Generate algorithm based on type
                if (['quicksort', 'mergesort', 'heapsort', 'radixsort', 'timsort'].includes(type)) {
                    result = this.algorithmGenerator.generateSortingAlgorithm(type, dataSize);
                } else if (['binary', 'linear', 'interpolation', 'exponential', 'fibonacci'].includes(type)) {
                    result = this.algorithmGenerator.generateSearchAlgorithm(type, dataSize);
                } else if (['dijkstra', 'astar', 'bellmanford', 'floydwarshall', 'prim', 'kruskal'].includes(type)) {
                    result = this.algorithmGenerator.generateGraphAlgorithm(type, dataSize);
                } else if (['linear-regression', 'logistic-regression', 'decision-tree', 'random-forest', 'neural-network', 'k-means'].includes(type)) {
                    result = this.algorithmGenerator.generateMLAlgorithm(type, dataSize);
                } else {
                    return res.status(400).json({
                        error: 'Invalid algorithm type',
                        message: 'Unsupported algorithm type'
                    });
                }

                // Apply energy optimization
                if (optimizationLevel === 'advanced' || optimizationLevel === 'maximum') {
                    result = this.energyOptimizer.optimizeAlgorithmExecution(
                        result.algorithm, 
                        type, 
                        dataSize
                    );
                }

                // Consume energy
                this.energyOptimizer.consumeEnergy(result.estimatedEnergy || 5);

                // Update performance metrics
                this.updatePerformanceMetrics(startTime, true);

                res.json({
                    ...result,
                    generatedAt: new Date().toISOString(),
                    responseTime: Math.round(performance.now() - startTime)
                });

            } catch (error) {
                this.updatePerformanceMetrics(startTime, false);
                this.handleError(res, error, 'Failed to generate algorithm');
            }
        });

        // Apply API boosters
        this.app.post('/api/boost', async (req, res) => {
            const startTime = performance.now();
            
            try {
                const { algorithm, boosters } = req.body;
                
                if (!algorithm) {
                    return res.status(400).json({
                        error: 'Invalid input',
                        message: 'Algorithm is required'
                    });
                }

                const result = await this.apiBooster.optimizeAlgorithmExecution(
                    algorithm.algorithm || algorithm,
                    algorithm.type || 'general',
                    algorithm.dataSize || 1000
                );

                this.updatePerformanceMetrics(startTime, true);

                res.json({
                    ...algorithm,
                    ...result,
                    boostedAt: new Date().toISOString(),
                    responseTime: Math.round(performance.now() - startTime)
                });

            } catch (error) {
                this.updatePerformanceMetrics(startTime, false);
                this.handleError(res, error, 'Failed to apply API boosters');
            }
        });

        // Optimize energy
        this.app.post('/api/optimize-energy', async (req, res) => {
            const startTime = performance.now();
            
            try {
                const { algorithm, energyLevel } = req.body;
                
                if (!algorithm) {
                    return res.status(400).json({
                        error: 'Invalid input',
                        message: 'Algorithm is required'
                    });
                }

                const result = this.energyOptimizer.createEnergyEfficientVersion(
                    algorithm.algorithm || algorithm,
                    algorithm.type || 'general',
                    algorithm.dataSize || 1000
                );

                this.updatePerformanceMetrics(startTime, true);

                res.json({
                    ...algorithm,
                    ...result,
                    optimizedAt: new Date().toISOString(),
                    responseTime: Math.round(performance.now() - startTime)
                });

            } catch (error) {
                this.updatePerformanceMetrics(startTime, false);
                this.handleError(res, error, 'Failed to optimize energy');
            }
        });

        // Run benchmark
        this.app.post('/api/benchmark', async (req, res) => {
            const startTime = performance.now();
            
            try {
                const { algorithms, dataSizes } = req.body;
                
                if (!algorithms || !dataSizes) {
                    return res.status(400).json({
                        error: 'Invalid input',
                        message: 'Algorithms and dataSizes are required'
                    });
                }

                const results = await this.runBenchmark(algorithms, dataSizes);

                this.updatePerformanceMetrics(startTime, true);

                res.json({
                    results,
                    benchmarkedAt: new Date().toISOString(),
                    responseTime: Math.round(performance.now() - startTime)
                });

            } catch (error) {
                this.updatePerformanceMetrics(startTime, false);
                this.handleError(res, error, 'Failed to run benchmark');
            }
        });

        // Get energy status
        this.app.get('/api/energy', (req, res) => {
            try {
                const status = this.energyOptimizer.getEnergyStatus();
                res.json(status);
            } catch (error) {
                this.handleError(res, error, 'Failed to get energy status');
            }
        });

        // Recharge energy
        this.app.post('/api/energy/recharge', (req, res) => {
            try {
                const { amount = 25 } = req.body;
                this.energyOptimizer.rechargeEnergy(amount);
                
                res.json({
                    message: 'Energy recharged successfully',
                    newLevel: this.energyOptimizer.energyLevel,
                    rechargedAt: new Date().toISOString()
                });
            } catch (error) {
                this.handleError(res, error, 'Failed to recharge energy');
            }
        });

        // Set power mode
        this.app.post('/api/energy/mode', (req, res) => {
            try {
                const { mode } = req.body;
                
                if (!['eco', 'balanced', 'performance', 'turbo'].includes(mode)) {
                    return res.status(400).json({
                        error: 'Invalid power mode',
                        message: 'Mode must be eco, balanced, performance, or turbo'
                    });
                }

                const success = this.energyOptimizer.setPowerMode(mode);
                
                if (success) {
                    res.json({
                        message: 'Power mode changed successfully',
                        mode: this.energyOptimizer.getPowerMode(),
                        changedAt: new Date().toISOString()
                    });
                } else {
                    res.status(400).json({
                        error: 'Failed to change power mode',
                        message: 'Invalid mode specified'
                    });
                }
            } catch (error) {
                this.handleError(res, error, 'Failed to change power mode');
            }
        });

        // Get performance metrics
        this.app.get('/api/performance', (req, res) => {
            try {
                const metrics = {
                    ...this.performanceMetrics,
                    energy: this.energyOptimizer.getEnergyStatus(),
                    apiBooster: this.apiBooster.getPerformanceMetrics(),
                    timestamp: new Date().toISOString()
                };
                
                res.json(metrics);
            } catch (error) {
                this.handleError(res, error, 'Failed to get performance metrics');
            }
        });

        // Get optimization strategies
        this.app.get('/api/optimization-strategies', (req, res) => {
            try {
                const strategies = this.energyOptimizer.getOptimizationStrategies();
                res.json(strategies);
            } catch (error) {
                this.handleError(res, error, 'Failed to get optimization strategies');
            }
        });

        // Clear cache
        this.app.post('/api/cache/clear', (req, res) => {
            try {
                this.apiBooster.clearCache();
                res.json({
                    message: 'Cache cleared successfully',
                    clearedAt: new Date().toISOString()
                });
            } catch (error) {
                this.handleError(res, error, 'Failed to clear cache');
            }
        });

        // Get cache statistics
        this.app.get('/api/cache/stats', (req, res) => {
            try {
                const stats = this.apiBooster.getCacheStats();
                res.json(stats);
            } catch (error) {
                this.handleError(res, error, 'Failed to get cache statistics');
            }
        });

        // Serve main page
        this.app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, 'public', 'index.html'));
        });

        // 404 handler
        this.app.use('*', (req, res) => {
            res.status(404).json({
                error: 'Not Found',
                message: `Route ${req.originalUrl} not found`,
                timestamp: new Date().toISOString()
            });
        });
    }

    /**
     * Setup error handling
     */
    setupErrorHandling() {
        // Global error handler
        this.app.use((error, req, res, next) => {
            console.error('Unhandled error:', error);
            
            // Log error details
            this.logError(error, req);
            
            // Don't leak error details in production
            const isDevelopment = process.env.NODE_ENV !== 'production';
            
            res.status(500).json({
                error: 'Internal Server Error',
                message: isDevelopment ? error.message : 'An unexpected error occurred',
                timestamp: new Date().toISOString(),
                ...(isDevelopment && { stack: error.stack })
            });
        });

        // Handle uncaught exceptions
        process.on('uncaughtException', (error) => {
            console.error('Uncaught Exception:', error);
            this.logError(error);
            process.exit(1);
        });

        // Handle unhandled promise rejections
        process.on('unhandledRejection', (reason, promise) => {
            console.error('Unhandled Rejection at:', promise, 'reason:', reason);
            this.logError(new Error(reason));
        });

        // Graceful shutdown
        process.on('SIGTERM', () => {
            console.log('SIGTERM received, shutting down gracefully');
            this.shutdown();
        });

        process.on('SIGINT', () => {
            console.log('SIGINT received, shutting down gracefully');
            this.shutdown();
        });
    }

    /**
     * Handle API errors
     */
    handleError(res, error, message) {
        console.error('API Error:', error);
        
        const statusCode = error.statusCode || 500;
        const errorMessage = error.message || message;
        
        // Log error
        this.logError(error);
        
        res.status(statusCode).json({
            error: error.name || 'Error',
            message: errorMessage,
            timestamp: new Date().toISOString(),
            ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
        });
    }

    /**
     * Log error with context
     */
    logError(error, req = null) {
        const errorInfo = {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString(),
            ...(req && {
                method: req.method,
                url: req.url,
                ip: req.ip,
                userAgent: req.get('User-Agent')
            })
        };
        
        console.error('Error logged:', JSON.stringify(errorInfo, null, 2));
        
        // Update error counts
        const errorType = error.name || 'UnknownError';
        const currentCount = this.performanceMetrics.errorCounts.get(errorType) || 0;
        this.performanceMetrics.errorCounts.set(errorType, currentCount + 1);
    }

    /**
     * Update performance metrics
     */
    updatePerformanceMetrics(startTime, success) {
        const responseTime = performance.now() - startTime;
        
        this.performanceMetrics.totalRequests++;
        
        if (success) {
            this.performanceMetrics.successfulRequests++;
        } else {
            this.performanceMetrics.failedRequests++;
        }
        
        // Update average response time
        const total = this.performanceMetrics.totalRequests;
        const currentAvg = this.performanceMetrics.averageResponseTime;
        this.performanceMetrics.averageResponseTime = 
            (currentAvg * (total - 1) + responseTime) / total;
    }

    /**
     * Run benchmark
     */
    async runBenchmark(algorithms, dataSizes) {
        const results = [];
        
        for (const algorithm of algorithms) {
            for (const dataSize of dataSizes) {
                try {
                    const startTime = performance.now();
                    
                    let result;
                    if (['quicksort', 'mergesort', 'heapsort', 'radixsort', 'timsort'].includes(algorithm)) {
                        result = this.algorithmGenerator.generateSortingAlgorithm(algorithm, dataSize);
                    } else if (['binary', 'linear', 'interpolation', 'exponential', 'fibonacci'].includes(algorithm)) {
                        result = this.algorithmGenerator.generateSearchAlgorithm(algorithm, dataSize);
                    } else if (['dijkstra', 'astar', 'bellmanford', 'floydwarshall', 'prim', 'kruskal'].includes(algorithm)) {
                        result = this.algorithmGenerator.generateGraphAlgorithm(algorithm, dataSize);
                    } else if (['linear-regression', 'logistic-regression', 'decision-tree', 'random-forest', 'neural-network', 'k-means'].includes(algorithm)) {
                        result = this.algorithmGenerator.generateMLAlgorithm(algorithm, dataSize);
                    } else {
                        continue;
                    }
                    
                    const executionTime = performance.now() - startTime;
                    
                    results.push({
                        algorithm,
                        dataSize,
                        executionTime: Math.round(executionTime),
                        energyEfficiency: result.energyEfficiency,
                        timeComplexity: result.timeComplexity,
                        spaceComplexity: result.spaceComplexity,
                        estimatedEnergy: result.estimatedEnergy
                    });
                    
                } catch (error) {
                    console.error(`Benchmark failed for ${algorithm} with size ${dataSize}:`, error);
                    results.push({
                        algorithm,
                        dataSize,
                        error: error.message,
                        executionTime: -1
                    });
                }
            }
        }
        
        return results;
    }

    /**
     * Start performance monitoring
     */
    startPerformanceMonitoring() {
        setInterval(() => {
            // Log performance metrics every 5 minutes
            console.log('Performance Metrics:', {
                totalRequests: this.performanceMetrics.totalRequests,
                successRate: this.performanceMetrics.totalRequests > 0 ? 
                    (this.performanceMetrics.successfulRequests / this.performanceMetrics.totalRequests) * 100 : 0,
                averageResponseTime: Math.round(this.performanceMetrics.averageResponseTime),
                errorCounts: Object.fromEntries(this.performanceMetrics.errorCounts),
                memoryUsage: process.memoryUsage(),
                uptime: process.uptime()
            });
        }, 300000); // 5 minutes
    }

    /**
     * Start the server
     */
    start() {
        this.app.listen(this.port, () => {
            console.log(`🚀 Algorithm Energy Generator Server running on port ${this.port}`);
            console.log(`📊 Health check: http://localhost:${this.port}/health`);
            console.log(`🌐 Web interface: http://localhost:${this.port}`);
            console.log(`⚡ Energy status: http://localhost:${this.port}/api/energy`);
            console.log(`📈 Performance: http://localhost:${this.port}/api/performance`);
        });
    }

    /**
     * Graceful shutdown
     */
    shutdown() {
        console.log('Shutting down server...');
        
        // Close API booster
        this.apiBooster.shutdown();
        
        // Close server
        process.exit(0);
    }
}

// Create and start server
const server = new AlgorithmEnergyServer();
server.start();

module.exports = AlgorithmEnergyServer;