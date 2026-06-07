import type { OpenClawConfig } from "../../config/types.openclaw.js";
import type { PluginDiscoveryResult } from "../../plugins/discovery.js";
/**
 * Persisted-auth state probes backed by bundled channel package metadata.
 */
/**
 * Lists bundled channels that declare persisted-auth state metadata.
 */
export declare function listBundledChannelIdsWithPersistedAuthState(discovery?: PluginDiscoveryResult): string[];
/**
 * Returns whether a bundled channel reports persisted auth state.
 */
export declare function hasBundledChannelPersistedAuthState(params: {
    channelId: string;
    cfg: OpenClawConfig;
    env?: NodeJS.ProcessEnv;
    discovery?: PluginDiscoveryResult;
}): boolean;
