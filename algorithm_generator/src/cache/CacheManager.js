const NodeCache = require('node-cache');

class CacheManager {
  constructor() {
    this.cache = new NodeCache({
      stdTTL: 3600, // 1 hour default TTL
      checkperiod: 600, // Check for expired keys every 10 minutes
      useClones: false, // Don't clone objects for better performance
      deleteOnExpire: true,
      maxKeys: 10000 // Maximum number of keys
    });

    this.stats = {
      hits: 0,
      misses: 0,
      sets: 0,
      deletes: 0,
      errors: 0
    };

    this.compressionThreshold = 1024; // Compress values larger than 1KB
  }

  async get(key) {
    try {
      const value = this.cache.get(key);
      if (value !== undefined) {
        this.stats.hits++;
        return this.decompress(value);
      } else {
        this.stats.misses++;
        return null;
      }
    } catch (error) {
      this.stats.errors++;
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set(key, value, ttl = null) {
    try {
      const compressedValue = this.compress(value);
      const success = this.cache.set(key, compressedValue, ttl || 3600);
      if (success) {
        this.stats.sets++;
      }
      return success;
    } catch (error) {
      this.stats.errors++;
      console.error('Cache set error:', error);
      return false;
    }
  }

  async del(key) {
    try {
      const deleted = this.cache.del(key);
      this.stats.deletes += deleted;
      return deleted > 0;
    } catch (error) {
      this.stats.errors++;
      console.error('Cache delete error:', error);
      return false;
    }
  }

  async flush() {
    try {
      this.cache.flushAll();
      return true;
    } catch (error) {
      this.stats.errors++;
      console.error('Cache flush error:', error);
      return false;
    }
  }

  async mget(keys) {
    try {
      const values = this.cache.mget(keys);
      const result = {};
      
      for (const [key, value] of Object.entries(values)) {
        if (value !== undefined) {
          this.stats.hits++;
          result[key] = this.decompress(value);
        } else {
          this.stats.misses++;
        }
      }
      
      return result;
    } catch (error) {
      this.stats.errors++;
      console.error('Cache mget error:', error);
      return {};
    }
  }

  async mset(keyValuePairs, ttl = null) {
    try {
      const compressedPairs = [];
      
      for (const { key, val } of keyValuePairs) {
        compressedPairs.push({
          key,
          val: this.compress(val),
          ttl: ttl || 3600
        });
      }
      
      const success = this.cache.mset(compressedPairs);
      if (success) {
        this.stats.sets += keyValuePairs.length;
      }
      
      return success;
    } catch (error) {
      this.stats.errors++;
      console.error('Cache mset error:', error);
      return false;
    }
  }

  getStats() {
    const cacheStats = this.cache.getStats();
    return {
      ...this.stats,
      keys: cacheStats.keys,
      hits: this.stats.hits,
      misses: this.stats.misses,
      hitRate: this.stats.hits / (this.stats.hits + this.stats.misses) || 0,
      ksize: cacheStats.ksize,
      vsize: cacheStats.vsize
    };
  }

  compress(value) {
    const serialized = JSON.stringify(value);
    
    if (serialized.length > this.compressionThreshold) {
      // Simple compression simulation - in production, use actual compression
      return {
        compressed: true,
        data: serialized,
        originalSize: serialized.length
      };
    }
    
    return value;
  }

  decompress(value) {
    if (value && typeof value === 'object' && value.compressed) {
      return JSON.parse(value.data);
    }
    
    return value;
  }

  // Advanced caching patterns
  async getOrSet(key, fetchFunction, ttl = null) {
    let value = await this.get(key);
    
    if (value === null) {
      try {
        value = await fetchFunction();
        await this.set(key, value, ttl);
      } catch (error) {
        console.error('Cache getOrSet fetch error:', error);
        throw error;
      }
    }
    
    return value;
  }

  async invalidatePattern(pattern) {
    try {
      const keys = this.cache.keys();
      const regex = new RegExp(pattern);
      const keysToDelete = keys.filter(key => regex.test(key));
      
      const deleted = this.cache.del(keysToDelete);
      this.stats.deletes += deleted;
      
      return deleted;
    } catch (error) {
      this.stats.errors++;
      console.error('Cache invalidatePattern error:', error);
      return 0;
    }
  }

  async warmup(keyValuePairs) {
    try {
      return await this.mset(keyValuePairs);
    } catch (error) {
      this.stats.errors++;
      console.error('Cache warmup error:', error);
      return false;
    }
  }

  // Cache maintenance
  cleanup() {
    try {
      // Force cleanup of expired keys
      const keys = this.cache.keys();
      keys.forEach(key => {
        this.cache.get(key); // This will trigger cleanup of expired keys
      });
    } catch (error) {
      console.error('Cache cleanup error:', error);
    }
  }

  // Event handlers
  onExpired(callback) {
    this.cache.on('expired', callback);
  }

  onFlush(callback) {
    this.cache.on('flush', callback);
  }

  onSet(callback) {
    this.cache.on('set', callback);
  }

  onDel(callback) {
    this.cache.on('del', callback);
  }
}

module.exports = CacheManager;