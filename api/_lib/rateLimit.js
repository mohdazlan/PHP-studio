import { getSupabaseConfig, supabaseRequest } from './supabase.js';

export const RATE_LIMIT_MAX = 10;
export const RATE_LIMIT_WINDOW_SECONDS = 3600;
const RATE_LIMIT_WINDOW_MS = RATE_LIMIT_WINDOW_SECONDS * 1000;

// In-memory fallback when Supabase is not configured or unavailable
const memoryBuckets = new Map();

function checkMemoryRateLimit(anonymousId) {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (memoryBuckets.get(anonymousId) || []).filter((ts) => ts > cutoff);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    const oldest = timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    memoryBuckets.set(anonymousId, timestamps);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  timestamps.push(now);
  memoryBuckets.set(anonymousId, timestamps);
  return {
    allowed: true,
    remaining: Math.max(0, RATE_LIMIT_MAX - timestamps.length),
    retryAfterSeconds: 0,
  };
}

/**
 * Enforce 10 hint requests per anonymous session ID per hour.
 * Uses Supabase RPC when configured, with an in-memory fallback.
 */
export async function checkHintRateLimit(anonymousId) {
  if (getSupabaseConfig()) {
    try {
      const result = await supabaseRequest('/rest/v1/rpc/consume_hint_rate_limit', {
        method: 'POST',
        body: {
          p_anonymous_id: anonymousId,
          p_limit: RATE_LIMIT_MAX,
          p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
        },
      });

      const row = Array.isArray(result) ? result[0] : result;
      if (row && typeof row.allowed === 'boolean') {
        const resetAtMs = row.reset_at ? new Date(row.reset_at).getTime() : Date.now() + RATE_LIMIT_WINDOW_MS;
        const retryAfterSeconds = row.allowed
          ? 0
          : Math.max(1, Math.ceil((resetAtMs - Date.now()) / 1000));
        return {
          allowed: row.allowed,
          remaining: Number.isFinite(row.remaining) ? row.remaining : 0,
          retryAfterSeconds,
        };
      }
    } catch {
      // Fall back to in-memory limiter if Supabase RPC is unavailable
    }
  }

  return checkMemoryRateLimit(anonymousId);
}
