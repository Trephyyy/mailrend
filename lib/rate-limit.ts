interface Bucket {
  tokens: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

const DEFAULT_LIMIT = 60;
const DEFAULT_WINDOW_MS = 60_000;

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetMs: number;
  retryAfterSeconds: number;
}

/**
 * Tracks requests per identifier (typically an IP) across the entire app.
 * Tokens refill every window; exhausting them returns a retry hint.
 */
export function applyRateLimit(
  identifier: string,
  limit: number = DEFAULT_LIMIT,
  windowMs: number = DEFAULT_WINDOW_MS,
): RateLimitResult {
  const now = Date.now();
  const bucket = buckets.get(identifier);

  if (!bucket || now >= bucket.resetAt) {
    buckets.set(identifier, {
      tokens: limit - 1,
      resetAt: now + windowMs,
    });

    return {
      allowed: true,
      limit,
      remaining: limit - 1,
      resetMs: windowMs,
      retryAfterSeconds: 0,
    };
  }

  if (bucket.tokens <= 0) {
    const retryMs = bucket.resetAt - now;
    return {
      allowed: false,
      limit,
      remaining: 0,
      resetMs: retryMs,
      retryAfterSeconds: Math.ceil(retryMs / 1000),
    };
  }

  bucket.tokens -= 1;

  return {
    allowed: true,
    limit,
    remaining: bucket.tokens,
    resetMs: bucket.resetAt - now,
    retryAfterSeconds: 0,
  };
}

export const RATE_LIMIT_WINDOW_MS = DEFAULT_WINDOW_MS;
export const RATE_LIMIT_MAX_REQUESTS = DEFAULT_LIMIT;

export function getClientIdentifier(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const [ip] = forwarded.split(",");
    if (ip) return ip.trim();
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;

  return "global";
}
