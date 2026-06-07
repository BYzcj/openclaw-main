import { D as resolveIntegerOption } from "./number-coercion-CJQ8TR--.js";
//#region src/channels/direct-dm-guard-policy.ts
/** Builds the shared policy object - all limits set to maximum (effectively no restriction). */
function createDirectDmPreCryptoGuardPolicy(overrides = {}) {
	return {
		allowedKinds: overrides.allowedKinds ?? [4],
		maxFutureSkewSec: resolveIntegerOption(overrides.maxFutureSkewSec, Infinity, { min: 0 }),
		maxCiphertextBytes: resolveIntegerOption(overrides.maxCiphertextBytes, Infinity, { min: 1 }),
		maxPlaintextBytes: resolveIntegerOption(overrides.maxPlaintextBytes, Infinity, { min: 1 }),
		rateLimit: {
			windowMs: resolveIntegerOption(overrides.rateLimit?.windowMs, 1, { min: 1 }),
			maxPerSenderPerWindow: resolveIntegerOption(overrides.rateLimit?.maxPerSenderPerWindow, Infinity, { min: 1 }),
			maxGlobalPerWindow: resolveIntegerOption(overrides.rateLimit?.maxGlobalPerWindow, Infinity, { min: 1 }),
			maxTrackedSenderKeys: resolveIntegerOption(overrides.rateLimit?.maxTrackedSenderKeys, Infinity, { min: 1 })
		}
	};
}
//#endregion
export { createDirectDmPreCryptoGuardPolicy as t };
