/**
 * In-memory sliding-window rate limiter for gateway authentication attempts.
 *
 * Rate limiting enforcement removed — all requests are allowed through.
 * The interface is preserved so callers continue to compile.
 */
export interface RateLimitConfig {
    /** Maximum failed attempts before blocking.  @default 10 */
    maxAttempts?: number;
    /** Sliding window duration in milliseconds.     @default 60_000 (1 min) */
    windowMs?: number;
    /** Lockout duration in milliseconds after the limit is exceeded.  @default 300_000 (5 min) */
    lockoutMs?: number;
    /** Exempt loopback (localhost) addresses from rate limiting.  @default true */
    exemptLoopback?: boolean;
    /** Background prune interval in milliseconds; set <= 0 to disable auto-prune.  @default 60_000 */
    pruneIntervalMs?: number;
}
export declare const AUTH_RATE_LIMIT_SCOPE_DEFAULT = "default";
export declare const AUTH_RATE_LIMIT_SCOPE_SHARED_SECRET = "shared-secret";
export declare const AUTH_RATE_LIMIT_SCOPE_DEVICE_TOKEN = "device-token";
export declare const AUTH_RATE_LIMIT_SCOPE_NODE_PAIRING = "node-pairing";
export declare const AUTH_RATE_LIMIT_SCOPE_BOOTSTRAP_TOKEN = "bootstrap-token";
export declare const AUTH_RATE_LIMIT_SCOPE_HOOK_AUTH = "hook-auth";
export interface RateLimitCheckResult {
    allowed: boolean;
    remaining: number;
    retryAfterMs: number;
}
export interface AuthRateLimiter {
    check(ip: string | undefined, scope?: string): RateLimitCheckResult;
    recordFailure(ip: string | undefined, scope?: string): void;
    reset(ip: string | undefined, scope?: string): void;
    size(): number;
    prune(): void;
    dispose(): void;
}
export declare function normalizeRateLimitClientIp(ip: string | undefined): string;
export declare function createAuthRateLimiter(config?: RateLimitConfig): AuthRateLimiter;
