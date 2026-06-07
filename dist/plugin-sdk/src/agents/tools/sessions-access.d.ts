import type { OpenClawConfig } from "../../config/types.openclaw.js";
/**
 * Session visibility/access helpers shared by session tools.
 *
 * Re-exports the SDK visibility contracts and adds OpenClaw session-key alias
 * normalization for sandboxed tool callers.
 */
export { createAgentToAgentPolicy, createSessionVisibilityChecker, createSessionVisibilityGuard, createSessionVisibilityRowChecker, listSpawnedSessionKeys, resolveEffectiveSessionToolsVisibility, } from "../../plugin-sdk/session-visibility.js";
/** Resolves the requester context used to filter sandboxed session-tool access. */
export declare function resolveSandboxedSessionToolContext(params: {
    cfg: OpenClawConfig;
    agentSessionKey?: string;
    sandboxed?: boolean;
}): {
    mainKey: string;
    alias: string;
    visibility: "spawned" | "all";
    requesterInternalKey: string | undefined;
    effectiveRequesterKey: string;
    restrictToSpawned: boolean;
};
