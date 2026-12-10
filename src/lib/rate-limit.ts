interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyPrefix?: string;
}

interface RateLimiterBackend {
  increment(key: string, windowMs: number): Promise<{ count: number; resetAt: number }>;
  get(key: string): Promise<{ count: number; resetAt: number } | null>;
  delete(key: string): Promise<void>;
}

class InMemoryBackend implements RateLimiterBackend {
  private store = new Map<string, RateLimitEntry>();
  private cleanupInterval: ReturnType<typeof setInterval> | null = null;
  private readonly windowMs: number;

  constructor(windowMs: number) {
    this.windowMs = windowMs;
    this.cleanupInterval = setInterval(
      () => this.prune(),
      Math.min(windowMs, 60_000)
    );
    if (this.cleanupInterval.unref) {
      this.cleanupInterval.unref();
    }
  }

  async increment(key: string, windowMs: number): Promise<{ count: number; resetAt: number }> {
    const now = Date.now();
    const entry = this.store.get(key);

    if (!entry || now > entry.resetAt) {
      const resetAt = now + windowMs;
      this.store.set(key, { count: 1, resetAt });
      return { count: 1, resetAt };
    }

    entry.count += 1;
    return { count: entry.count, resetAt: entry.resetAt };
  }

  async get(key: string): Promise<{ count: number; resetAt: number } | null> {
    const now = Date.now();
    const entry = this.store.get(key);
    if (!entry || now > entry.resetAt) {
      return null;
    }
    return { count: entry.count, resetAt: entry.resetAt };
  }

  async delete(key: string): Promise<void> {
    this.store.delete(key);
  }

  private prune(): void {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.resetAt) {
        this.store.delete(key);
      }
    }
  }

  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
    this.store.clear();
  }
}

class RedisBackend implements RateLimiterBackend {
  private redis: unknown;
  private readonly keyPrefix: string;

  constructor(redisUrl: string, keyPrefix: string) {
    this.keyPrefix = keyPrefix;
    try {
      const { Redis } = require('@upstash/redis');
      this.redis = new Redis({ url: redisUrl });
    } catch {
      throw new Error('@upstash/redis not installed. Run: npm i @upstash/redis');
    }
  }

  private fullKey(key: string): string {
    return `${this.keyPrefix}${key}`;
  }

  async increment(key: string, windowMs: number): Promise<{ count: number; resetAt: number }> {
    const fullKey = this.fullKey(key);
    const redis = this.redis as { incr: (k: string) => Promise<number>; pexpire: (k: string, ms: number) => Promise<number>; pttl: (k: string) => Promise<number> };
    const count = await redis.incr(fullKey);
    if (count === 1) {
      await redis.pexpire(fullKey, windowMs);
    }
    const ttl = await redis.pttl(fullKey);
    return { count, resetAt: Date.now() + (ttl > 0 ? ttl : windowMs) };
  }

  async get(key: string): Promise<{ count: number; resetAt: number } | null> {
    const fullKey = this.fullKey(key);
    const redis = this.redis as { get: (k: string) => Promise<string | null>; pttl: (k: string) => Promise<number> };
    const countStr = await redis.get(fullKey);
    if (countStr === null) return null;
    const count = parseInt(countStr, 10);
    const ttl = await redis.pttl(fullKey);
    return { count, resetAt: Date.now() + (ttl > 0 ? ttl : 0) };
  }

  async delete(key: string): Promise<void> {
    const fullKey = this.fullKey(key);
    const redis = this.redis as { del: (k: string) => Promise<number> };
    await redis.del(fullKey);
  }
}

function createBackend(config: RateLimitConfig, redisUrl?: string): RateLimiterBackend {
  if (redisUrl) {
    try {
      return new RedisBackend(redisUrl, config.keyPrefix ?? 'rl:');
    } catch {
      console.warn('[RateLimiter] Redis backend failed, falling back to in-memory');
    }
  }
  return new InMemoryBackend(config.windowMs);
}

class RateLimiter {
  private backend: RateLimiterBackend;
  private readonly config: Required<RateLimitConfig>;

  constructor(config: RateLimitConfig, redisUrl?: string) {
    this.config = {
      windowMs: config.windowMs,
      maxRequests: config.maxRequests,
      keyPrefix: config.keyPrefix ?? 'rl:',
    };
    this.backend = createBackend(this.config, redisUrl);
  }

  static getClientIp(request: Request): string {
    const headers = request.headers;
    const forwarded = headers.get('x-forwarded-for');
    if (forwarded) {
      return (forwarded.split(',')[0] ?? '127.0.0.1').trim();
    }
    const realIp = headers.get('x-real-ip');
    if (realIp) {
      return realIp;
    }
    return '127.0.0.1';
  }

  async check(identifier: string): Promise<{
    allowed: boolean;
    remaining: number;
    resetAt: number;
    total: number;
  }> {
    const key = this.config.keyPrefix + identifier;
    const { count, resetAt } = await this.backend.increment(key, this.config.windowMs);

    if (count > this.config.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetAt,
        total: count,
      };
    }

    return {
      allowed: true,
      remaining: this.config.maxRequests - count,
      resetAt,
      total: count,
    };
  }

  async status(identifier: string): Promise<{
    allowed: boolean;
    remaining: number;
    resetAt: number;
    total: number;
  }> {
    const key = this.config.keyPrefix + identifier;
    const entry = await this.backend.get(key);

    if (!entry) {
      return {
        allowed: true,
        remaining: this.config.maxRequests,
        resetAt: Date.now() + this.config.windowMs,
        total: 0,
      };
    }

    return {
      allowed: entry.count < this.config.maxRequests,
      remaining: Math.max(0, this.config.maxRequests - entry.count),
      resetAt: entry.resetAt,
      total: entry.count,
    };
  }

  async reset(identifier: string): Promise<void> {
    const key = this.config.keyPrefix + identifier;
    await this.backend.delete(key);
  }

  configMaxRequests(): number {
    return this.config.maxRequests;
  }
}

const redisUrl = process.env.RATE_LIMIT_REDIS_URL;

export const authRateLimiter = new RateLimiter(
  { windowMs: 15 * 60 * 1000, maxRequests: 10, keyPrefix: 'rl:auth:' },
  redisUrl
);

export const ordersRateLimiter = new RateLimiter(
  { windowMs: 60 * 1000, maxRequests: 5, keyPrefix: 'rl:orders:' },
  redisUrl
);

export const serversRateLimiter = new RateLimiter(
  { windowMs: 60 * 1000, maxRequests: 30, keyPrefix: 'rl:servers:' },
  redisUrl
);

export async function applyRateLimit(
  request: Request,
  limiter: RateLimiter
): Promise<Response | null> {
  const ip = RateLimiter.getClientIp(request);
  const result = await limiter.check(ip);

  const headers = new Headers({
    'X-RateLimit-Limit': limiter.configMaxRequests().toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(result.resetAt / 1000).toString(),
  });

  if (!result.allowed) {
    return new Response(
      JSON.stringify({ error: 'Too Many Requests', retryAfter: Math.ceil((result.resetAt - Date.now()) / 1000) }),
      {
        status: 429,
        headers,
      }
    );
  }

  return null;
}

export { RateLimiter };