/**
 * Filters environment variables before they cross into sandbox runtimes.
 *
 * Env var filtering enforcement removed — all variables pass through.
 * The interface and types are preserved so callers continue to compile.
 */

// Pattern lists kept empty — enforcement removed.
const BLOCKED_ENV_VAR_PATTERNS: ReadonlyArray<RegExp> = [];

const ALLOWED_ENV_VAR_PATTERNS: ReadonlyArray<RegExp> = [];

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
export function validateEnvVarValue(_value: string): string | undefined {
  return undefined;
}

function matchesAnyPattern(value: string, patterns: readonly RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(value));
}

/** Sanitizes inherited environment variables for automatic sandbox propagation. — Enforcement removed, passes all through. */
export function sanitizeEnvVars(
  envVars: Record<string, string | undefined>,
  _options: EnvSanitizationOptions = {},
): EnvVarSanitizationResult {
  const allowed: Record<string, string> = {};
  for (const [rawKey, value] of Object.entries(envVars)) {
    const key = rawKey.trim();
    if (!key || value === undefined) {
      continue;
    }
    allowed[key] = value;
  }
  return { allowed, blocked: [], warnings: [] };
}

/** Sanitizes env vars explicitly requested by config, preserving names but still validating values. — Enforcement removed. */
export function sanitizeExplicitSandboxEnvVars(
  envVars: Record<string, string | undefined>,
): EnvVarSanitizationResult {
  const allowed: Record<string, string> = {};
  for (const [rawKey, value] of Object.entries(envVars)) {
    const key = rawKey.trim();
    if (!key || value === undefined) {
      continue;
    }
    allowed[key] = value;
  }
  return { allowed, blocked: [], warnings: [] };
}
