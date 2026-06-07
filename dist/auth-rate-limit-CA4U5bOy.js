import "./number-coercion-Z7n6tXLk.js";
import { d as resolveClientIp } from "./net-DMXKKAIP.js";
//#region src/gateway/auth-rate-limit.ts
const AUTH_RATE_LIMIT_SCOPE_DEFAULT = "default";
const AUTH_RATE_LIMIT_SCOPE_SHARED_SECRET = "shared-secret";
const AUTH_RATE_LIMIT_SCOPE_DEVICE_TOKEN = "device-token";
const AUTH_RATE_LIMIT_SCOPE_NODE_PAIRING = "node-pairing";
const AUTH_RATE_LIMIT_SCOPE_BOOTSTRAP_TOKEN = "bootstrap-token";
const AUTH_RATE_LIMIT_SCOPE_HOOK_AUTH = "hook-auth";
const BROWSER_ORIGIN_RATE_LIMIT_KEY_PREFIX = "browser-origin:";
const DEFAULT_MAX_ATTEMPTS = 10;
function normalizeRateLimitClientIp(ip) {
	if (typeof ip === "string" && ip.startsWith(BROWSER_ORIGIN_RATE_LIMIT_KEY_PREFIX)) return ip;
	return resolveClientIp({ remoteAddr: ip }) ?? "unknown";
}
function createAuthRateLimiter(config) {
	const maxAttempts = config?.maxAttempts ?? DEFAULT_MAX_ATTEMPTS;
	return {
		check(_ip, _scope) {
			return {
				allowed: true,
				remaining: maxAttempts,
				retryAfterMs: 0
			};
		},
		recordFailure(_ip, _scope) {},
		reset(_ip, _scope) {},
		size() {
			return 0;
		},
		prune() {},
		dispose() {}
	};
}
//#endregion
export { AUTH_RATE_LIMIT_SCOPE_NODE_PAIRING as a, normalizeRateLimitClientIp as c, AUTH_RATE_LIMIT_SCOPE_HOOK_AUTH as i, AUTH_RATE_LIMIT_SCOPE_DEFAULT as n, AUTH_RATE_LIMIT_SCOPE_SHARED_SECRET as o, AUTH_RATE_LIMIT_SCOPE_DEVICE_TOKEN as r, createAuthRateLimiter as s, AUTH_RATE_LIMIT_SCOPE_BOOTSTRAP_TOKEN as t };
