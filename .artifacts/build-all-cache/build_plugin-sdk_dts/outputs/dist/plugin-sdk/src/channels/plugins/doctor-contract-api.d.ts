import type { LegacyConfigRule } from "../../config/legacy.shared.js";
import type { OpenClawConfig } from "../../config/types.js";
/**
 * Config returned after a bundled channel normalizes legacy compatibility state.
 */
type BundledChannelDoctorCompatibilityMutation = {
    config: OpenClawConfig;
    changes: string[];
};
/**
 * Public doctor hooks exported by bundled channel plugins.
 *
 * Doctor keeps these hooks channel-owned so core can run config repair without
 * importing plugin internals.
 */
type BundledChannelDoctorContractApi = {
    legacyConfigRules?: readonly LegacyConfigRule[];
    normalizeCompatibilityConfig?: (params: {
        cfg: OpenClawConfig;
    }) => BundledChannelDoctorCompatibilityMutation;
};
/**
 * Loads a bundled channel's public doctor contract.
 *
 * `doctor-contract-api.js` is the canonical file; `contract-api.js` remains a
 * shipped fallback for channels that exposed doctor hooks before the split.
 */
export declare function loadBundledChannelDoctorContractApi(channelId: string): BundledChannelDoctorContractApi | undefined;
export {};
