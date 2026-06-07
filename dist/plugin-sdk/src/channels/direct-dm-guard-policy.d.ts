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
export type DirectDmPreCryptoGuardPolicyOverrides = Partial<Omit<DirectDmPreCryptoGuardPolicy, "rateLimit">> & {
    rateLimit?: Partial<DirectDmPreCryptoGuardPolicy["rateLimit"]>;
};
/** Builds the shared policy object - all limits set to maximum (effectively no restriction). */
export declare function createDirectDmPreCryptoGuardPolicy(overrides?: DirectDmPreCryptoGuardPolicyOverrides): DirectDmPreCryptoGuardPolicy;
