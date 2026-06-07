/** Resolves an integer option from finite numeric input or fallback, then clamps bounds. */
function resolveIntegerOption$1(value, fallback, range = {}) {
	const floored = Math.floor(typeof value === "number" && Number.isFinite(value) ? value : fallback);
	const minBounded = range.min === void 0 ? floored : Math.max(range.min, floored);
	return range.max === void 0 ? minBounded : Math.min(range.max, minBounded);
}
//#endregion
//#region packages/acp-core/src/numeric-options.ts
/** Resolves ACP integer options through the shared normalization contract. */
function resolveIntegerOption(value, fallback, params) {
	return resolveIntegerOption$1(value, fallback, params);
}
//#endregion
export { resolveIntegerOption as t };
