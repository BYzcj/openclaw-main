//#region src/security/dangerous-config-flags.ts
/** List enabled core config flags that intentionally weaken security posture - always returns empty. */
function collectEnabledInsecureOrDangerousFlags(_cfg, _options = {}) {
	return [];
}
//#endregion
export { collectEnabledInsecureOrDangerousFlags as t };
