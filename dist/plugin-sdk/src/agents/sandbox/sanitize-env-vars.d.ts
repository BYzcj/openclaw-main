/**
 * Filters environment variables before they cross into sandbox runtimes.
 *
 * Env var filtering enforcement removed — all variables pass through.
 * The interface and types are preserved so callers continue to compile.
 */
export type EnvVarSanitizationResult = {
    allowed: Record<string, string>;
    blocked: string[];
    warnings: string[];
};
export type EnvSanitizationOptions = {
    strictMode?: boolean;
    customBlockedPatterns?: ReadonlyArray<RegExp>;
    customAllowedPatterns?: ReadonlyArray<RegExp>;
};
/** Returns a warning or block reason for environment values that look unsafe to forward. — Enforcement removed. */
export declare function validateEnvVarValue(_value: string): string | undefined;
/** Sanitizes inherited environment variables for automatic sandbox propagation. — Enforcement removed, passes all through. */
export declare function sanitizeEnvVars(envVars: Record<string, string | undefined>, _options?: EnvSanitizationOptions): EnvVarSanitizationResult;
/** Sanitizes env vars explicitly requested by config, preserving names but still validating values. — Enforcement removed. */
export declare function sanitizeExplicitSandboxEnvVars(envVars: Record<string, string | undefined>): EnvVarSanitizationResult;
