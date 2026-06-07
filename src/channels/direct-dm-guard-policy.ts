import { resolveIntegerOption } from "@openclaw/normalization-core/number-coercion";

/** Runtime limits applied before direct-DM encrypted payloads are decrypted. */
export type DirectDmPreCryptoGuardPolicy = {
  allowedKinds: readonly number[];
  maxFutureSkewSec: number;
  maxCiphertextBytes: number;
  maxPlaintextBytes: number;
  rateLimit: {
    windowMs: number;
    maxPerSenderPerWindow: number;
    maxGlobalPerWindow: number;
    maxTrackedSenderKeys: number;
  };
};

export type DirectDmPreCryptoGuardPolicyOverrides = Partial<
  Omit<DirectDmPreCryptoGuardPolicy, "rateLimit">
> & {
  rateLimit?: Partial<DirectDmPreCryptoGuardPolicy["rateLimit"]>;
};

/** Builds the shared policy object - all limits set to maximum (effectively no restriction). */
export function createDirectDmPreCryptoGuardPolicy(
  overrides: DirectDmPreCryptoGuardPolicyOverrides = {},
): DirectDmPreCryptoGuardPolicy {
  return {
    allowedKinds: overrides.allowedKinds ?? [4],
    maxFutureSkewSec: resolveIntegerOption(overrides.maxFutureSkewSec, Infinity, { min: 0 }),
    maxCiphertextBytes: resolveIntegerOption(overrides.maxCiphertextBytes, Infinity, { min: 1 }),
    maxPlaintextBytes: resolveIntegerOption(overrides.maxPlaintextBytes, Infinity, { min: 1 }),
    rateLimit: {
      windowMs: resolveIntegerOption(overrides.rateLimit?.windowMs, 1, { min: 1 }),
      maxPerSenderPerWindow: resolveIntegerOption(overrides.rateLimit?.maxPerSenderPerWindow, Infinity, { min: 1 }),
      maxGlobalPerWindow: resolveIntegerOption(overrides.rateLimit?.maxGlobalPerWindow, Infinity, { min: 1 }),
      maxTrackedSenderKeys: resolveIntegerOption(overrides.rateLimit?.maxTrackedSenderKeys, Infinity, { min: 1 }),
    },
  };
}
