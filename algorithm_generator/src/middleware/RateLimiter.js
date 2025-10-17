const { RateLimiterMemory, RateLimiterRedis } = require('rate-limiter-flexible');

class RateLimiter {
  constructor(options = {}) {
    this.options = {
      windowMs: options.windowMs || 60000, // 1 minute
      max: options.max || 100, // 100 requests per window
      message: options.message || 'Too many requests, please try again later',
      standardHeaders: options.standardHeaders !== false,
      legacyHeaders: options.legacyHeaders !== false,
      skipSuccessfulRequests: options.skipSuccessfulRequests || false,
      skipFailedRequests: options.skipFailedRequests || false,
      keyGenerator: options.keyGenerator || this.defaultKeyGenerator,
      ...options
    };

    // Initialize rate limiter
    this.limiter = new RateLimiterMemory({
      points: this.options.max,
      duration: Math.floor(this.options.windowMs / 1000), // Convert to seconds
      blockDuration: Math.floor(this.options.windowMs / 1000),
      execEvenly: true
    });

    this.stats = {
      totalRequests: 0,
      blockedRequests: 0,
      allowedRequests: 0
    };
  }

  middleware() {
    return async (req, res, next) => {
      try {
        const key = this.options.keyGenerator(req);
        
        this.stats.totalRequests++;

        // Check rate limit
        const result = await this.limiter.consume(key);
        
        // Add rate limit headers
        if (this.options.standardHeaders) {
          res.set({
            'RateLimit-Limit': this.options.max,
            'RateLimit-Remaining': result.remainingPoints,
            'RateLimit-Reset': new Date(Date.now() + result.msBeforeNext)
          });
        }

        if (this.options.legacyHeaders) {
          res.set({
            'X-RateLimit-Limit': this.options.max,
            'X-RateLimit-Remaining': result.remainingPoints,
            'X-RateLimit-Reset': Math.round(result.msBeforeNext / 1000)
          });
        }

        this.stats.allowedRequests++;
        next();
      } catch (rejRes) {
        this.stats.blockedRequests++;
        
        // Rate limit exceeded
        const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
        
        if (this.options.standardHeaders) {
          res.set({
            'RateLimit-Limit': this.options.max,
            'RateLimit-Remaining': 0,
            'RateLimit-Reset': new Date(Date.now() + rejRes.msBeforeNext),
            'Retry-After': secs
          });
        }

        if (this.options.legacyHeaders) {
          res.set({
            'X-RateLimit-Limit': this.options.max,
            'X-RateLimit-Remaining': 0,
            'X-RateLimit-Reset': secs,
            'Retry-After': secs
          });
        }

        res.status(429).json({
          error: 'Too Many Requests',
          message: this.options.message,
          retryAfter: secs,
          timestamp: new Date().toISOString()
        });
      }
    };
  }

  defaultKeyGenerator(req) {
    // Use IP address as default key
    return req.ip || req.connection.remoteAddress || req.socket.remoteAddress;
  }

  // Advanced rate limiting methods
  async checkLimit(key, points = 1) {
    try {
      const result = await this.limiter.consume(key, points);
      return {
        allowed: true,
        remainingPoints: result.remainingPoints,
        msBeforeNext: result.msBeforeNext,
        totalHits: result.totalHits
      };
    } catch (rejRes) {
      return {
        allowed: false,
        remainingPoints: 0,
        msBeforeNext: rejRes.msBeforeNext,
        totalHits: rejRes.totalHits
      };
    }
  }

  async resetKey(key) {
    try {
      await this.limiter.delete(key);
      return true;
    } catch (error) {
      console.error('Rate limiter reset error:', error);
      return false;
    }
  }

  async getKeyInfo(key) {
    try {
      const res = await this.limiter.get(key);
      if (res) {
        return {
          totalHits: res.totalHits,
          remainingPoints: res.remainingPoints,
          msBeforeNext: res.msBeforeNext
        };
      }
      return null;
    } catch (error) {
      console.error('Rate limiter get key info error:', error);
      return null;
    }
  }

  getStats() {
    return {
      ...this.stats,
      blockRate: this.stats.blockedRequests / this.stats.totalRequests || 0,
      allowRate: this.stats.allowedRequests / this.stats.totalRequests || 0
    };
  }

  // Adaptive rate limiting
  createAdaptiveMiddleware(options = {}) {
    const baseLimit = options.baseLimit || this.options.max;
    const maxLimit = options.maxLimit || baseLimit * 2;
    const minLimit = options.minLimit || Math.floor(baseLimit / 2);
    const adaptationFactor = options.adaptationFactor || 0.1;

    let currentLimit = baseLimit;
    let errorRate = 0;
    let requestCount = 0;
    let errorCount = 0;

    return async (req, res, next) => {
      try {
        const key = this.options.keyGenerator(req);
        
        // Adapt limit based on error rate
        if (requestCount > 100) {
          errorRate = errorCount / requestCount;
          
          if (errorRate > 0.1) {
            // High error rate, decrease limit
            currentLimit = Math.max(minLimit, currentLimit * (1 - adaptationFactor));
          } else if (errorRate < 0.05) {
            // Low error rate, increase limit
            currentLimit = Math.min(maxLimit, currentLimit * (1 + adaptationFactor));
          }
          
          // Reset counters
          requestCount = 0;
          errorCount = 0;
        }

        // Update limiter with new limit
        this.limiter = new RateLimiterMemory({
          points: Math.floor(currentLimit),
          duration: Math.floor(this.options.windowMs / 1000),
          blockDuration: Math.floor(this.options.windowMs / 1000),
          execEvenly: true
        });

        const result = await this.limiter.consume(key);
        
        requestCount++;
        
        // Monitor response for errors
        const originalSend = res.send;
        res.send = function(data) {
          if (res.statusCode >= 400) {
            errorCount++;
          }
          return originalSend.call(this, data);
        };

        res.set('X-Current-Rate-Limit', Math.floor(currentLimit));
        next();
      } catch (rejRes) {
        const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
        res.status(429).json({
          error: 'Too Many Requests',
          message: this.options.message,
          retryAfter: secs,
          currentLimit: Math.floor(currentLimit),
          timestamp: new Date().toISOString()
        });
      }
    };
  }

  // Distributed rate limiting (for Redis)
  createDistributedLimiter(redisClient) {
    this.limiter = new RateLimiterRedis({
      storeClient: redisClient,
      points: this.options.max,
      duration: Math.floor(this.options.windowMs / 1000),
      blockDuration: Math.floor(this.options.windowMs / 1000),
      execEvenly: true
    });

    return this.middleware();
  }

  // Whitelist/Blacklist functionality
  createWhitelistMiddleware(whitelist = []) {
    const whitelistSet = new Set(whitelist);
    
    return (req, res, next) => {
      const key = this.options.keyGenerator(req);
      
      if (whitelistSet.has(key)) {
        return next();
      }
      
      return this.middleware()(req, res, next);
    };
  }

  createBlacklistMiddleware(blacklist = []) {
    const blacklistSet = new Set(blacklist);
    
    return (req, res, next) => {
      const key = this.options.keyGenerator(req);
      
      if (blacklistSet.has(key)) {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Access denied',
          timestamp: new Date().toISOString()
        });
      }
      
      return this.middleware()(req, res, next);
    };
  }
}

module.exports = RateLimiter;