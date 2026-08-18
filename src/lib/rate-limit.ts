// Small in-memory rate limiter for the admin login route.
//
// Limitation, stated plainly: this state lives in one server process's
// memory. On serverless hosting it protects against repeated attempts that
// land on the same warm instance, and resets if that instance restarts or a
// request is routed to a different one — it is not a substitute for a
// shared store (e.g. Redis) under sustained attack traffic. What it does
// give you, for zero cost and zero extra services, is a real speed bump
// against the casual/scripted brute-forcing that a small site is actually
// likely to see.

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 8;

/**
 * Call once per login attempt with a key identifying the source (we use the
 * request IP). Returns whether this key has exceeded MAX_ATTEMPTS within the
 * current window.
 */
export function checkRateLimit(key: string): {
  limited: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { limited: false };
  }

  bucket.count += 1;

  if (bucket.count > MAX_ATTEMPTS) {
    return {
      limited: true,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  return { limited: false };
}

/** Best-effort client IP extraction behind common proxies/hosts. */
export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

// Periodically sweep expired buckets so this Map doesn't grow forever on a
// long-lived instance. Harmless no-op cost on serverless cold starts.
const sweepInterval = setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (now > bucket.resetAt) buckets.delete(key);
  }
}, WINDOW_MS);
// @ts-ignore -- unref only exists on Node's Timeout, not the DOM type; this
// file only ever runs in the Node.js API route runtime.
sweepInterval.unref?.();
