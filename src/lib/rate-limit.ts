interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyPrefix?: string;
}

class RateLimiter {
  private store = new Map<string, RateLimitEntry>();
  private cleanupInterval: ReturnType<typeof setInterval> | null = null;
  private readonly config: Required<RateLimitConfig>;

  constructor(config: RateLimitConfig) {
    this.config = {
      windowMs: config.windowMs,
      maxRequests: config.maxRequests,
      keyPrefix: config.keyPrefix ?? 'rl:',
    };

    this.cleanupInterval = setInterval(
      () => this.prune(),
      Math.min(this.config.windowMs, 60_000)
    );

    if (this.cleanupInterval.unref) {
      this.cleanupInterval.unref();
    }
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
    const now = Date.now();
    const entry = this.store.get(key);

    if (!entry || now > entry.resetAt) {
      const resetAt = now + this.config.windowMs;
      this.store.set(key, { count: 1, resetAt });
      return {
        allowed: true,
        remaining: this.config.maxRequests - 1,
        resetAt,
        total: 1,
      };
    }

    const current = entry;
    if (current.count >= this.config.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: current.resetAt,
        total: current.count,
      };
    }

    current.count += 1;
    return {
      allowed: true,
      remaining: this.config.maxRequests - current.count,
      resetAt: current.resetAt,
      total: current.count,
    };
  }

  async status(identifier: string): Promise<{
    allowed: boolean;
    remaining: number;
    resetAt: number;
    total: number;
  }> {
    const key = this.config.keyPrefix + identifier;
    const now = Date.now();
    const entry = this.store.get(key);

    if (!entry || now > entry.resetAt) {
      return {
        allowed: true,
        remaining: this.config.maxRequests,
        resetAt: now + this.config.windowMs,
        total: 0,
      };
    }

    const current = entry;
    return {
      allowed: current.count < this.config.maxRequests,
      remaining: Math.max(0, this.config.maxRequests - current.count),
      resetAt: current.resetAt,
      total: current.count,
    };
  }

  reset(identifier: string): void {
    const key = this.config.keyPrefix + identifier;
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

  configMaxRequests(): number {
    return this.config.maxRequests;
  }

  size(): number {
    return this.store.size;
  }
}

export const authRateLimiter = new RateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 10,
  keyPrefix: 'rl:auth:',
});

export const ordersRateLimiter = new RateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 5,
  keyPrefix: 'rl:orders:',
});

export const serversRateLimiter = new RateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 30,
  keyPrefix: 'rl:servers:',
});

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
