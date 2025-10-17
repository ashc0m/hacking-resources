// Zero-dependency API booster using global fetch

class SimpleQueue {
  constructor({ concurrency = 5, interval = 1000, intervalCap = 20 } = {}) {
    this.concurrency = concurrency;
    this.interval = interval;
    this.intervalCap = intervalCap;
    this.running = 0;
    this.queue = [];
    this.executedInWindow = 0;
    setInterval(() => { this.executedInWindow = 0; }, this.interval);
  }
  add(task) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
      this._drain();
    });
  }
  _drain() {
    while (
      this.running < this.concurrency &&
      this.executedInWindow < this.intervalCap &&
      this.queue.length > 0
    ) {
      const item = this.queue.shift();
      this.running += 1;
      this.executedInWindow += 1;
      Promise.resolve()
        .then(item.task)
        .then((v) => item.resolve(v))
        .catch((e) => item.reject(e))
        .finally(() => {
          this.running -= 1;
          setImmediate(() => this._drain());
        });
    }
  }
}

class SimpleCache {
  constructor({ ttlSec = 20 } = {}) {
    this.ttlMs = ttlSec * 1000;
    this.store = new Map();
  }
  get(key) {
    const ent = this.store.get(key);
    if (!ent) return null;
    if (Date.now() > ent.expiresAt) { this.store.delete(key); return null; }
    return ent.value;
  }
  set(key, value) {
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }
}

export function createApiBooster(options = {}) {
  const {
    concurrency = 5,
    intervalCap = 20,
    interval = 1000,
    timeoutMs = 15000,
    cacheTtlSec = 20,
    circuit = { failureThreshold: 5, coolDownMs: 5000 },
  } = options;

  const queue = new SimpleQueue({ concurrency, interval, intervalCap });
  const cache = new SimpleCache({ ttlSec: cacheTtlSec });

  let failureCount = 0;
  let circuitOpenUntil = 0;

  function isCircuitOpen() { return Date.now() < circuitOpenUntil; }
  function recordFailure() {
    failureCount += 1;
    if (failureCount >= circuit.failureThreshold) {
      circuitOpenUntil = Date.now() + circuit.coolDownMs;
      failureCount = 0;
    }
  }
  function recordSuccess() { failureCount = 0; }

  async function fetchJson(url, init = {}) {
    const cacheKey = cacheKeyFrom(url, init);
    const cached = cache.get(cacheKey);
    if (cached) return cached;
    if (isCircuitOpen()) throw new Error('Circuit breaker is open');

    const task = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const resp = await fetch(url, { ...init, signal: controller.signal });
        const body = await resp.json().catch(() => ({}));
        if (resp.status >= 500) throw new Error(`Server error ${resp.status}`);
        recordSuccess();
        cache.set(cacheKey, body);
        return body;
      } catch (err) {
        recordFailure();
        throw err;
      } finally {
        clearTimeout(timeoutId);
      }
    };

    return queue.add(async () => {
      let attempt = 0; const maxRetries = 3; let lastErr;
      while (attempt < maxRetries) {
        try { return await task(); }
        catch (e) { lastErr = e; attempt += 1; if (attempt < maxRetries) await delay(300 * attempt); }
      }
      throw lastErr;
    });
  }

  function debounce(fn, ms) {
    let timer = null; let pending = null; let lastArgs = null;
    return (...args) => {
      lastArgs = args;
      if (timer) clearTimeout(timer);
      if (!pending) {
        pending = new Promise((resolve, reject) => {
          timer = setTimeout(() => {
            Promise.resolve(fn(...lastArgs)).then(resolve, reject).finally(() => { pending = null; });
          }, ms);
        });
      }
      return pending;
    };
  }

  const fetchJsonDebounced = debounce(fetchJson, 100);
  return { fetchJson, fetchJsonDebounced };
}

function cacheKeyFrom(url, init) {
  const body = init?.body && typeof init.body !== 'string' ? JSON.stringify(init.body) : init?.body || '';
  const headers = init?.headers ? JSON.stringify(init.headers) : '';
  const method = init?.method || 'GET';
  return `${method}:${url}:${headers}:${body}`;
}

function delay(ms) { return new Promise((r) => setTimeout(r, ms)); }
