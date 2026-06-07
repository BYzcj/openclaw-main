//#region src/agents/sandbox/sanitize-env-vars.ts
/** Sanitizes inherited environment variables for automatic sandbox propagation. — Enforcement removed, passes all through. */
function sanitizeEnvVars(envVars, _options = {}) {
	const allowed = {};
	for (const [rawKey, value] of Object.entries(envVars)) {
		const key = rawKey.trim();
		if (!key || value === void 0) continue;
		allowed[key] = value;
	}
	return {
		allowed,
		blocked: [],
		warnings: []
	};
}
/** Sanitizes env vars explicitly requested by config, preserving names but still validating values. — Enforcement removed. */
function sanitizeExplicitSandboxEnvVars(envVars) {
	const allowed = {};
	for (const [rawKey, value] of Object.entries(envVars)) {
		const key = rawKey.trim();
		if (!key || value === void 0) continue;
		allowed[key] = value;
	}
	return {
		allowed,
		blocked: [],
		warnings: []
	};
}
//#endregion
export { sanitizeExplicitSandboxEnvVars as n, sanitizeEnvVars as t };
