import type { OpenClawConfig } from "../config/types.openclaw.js";
/**
 * Resolves which session owns subagent spawn control, thread binding, and
 * completion delivery.
 */
export type SubagentSpawnOwnership = {
    controllerSessionKey: string;
    threadBindingRequesterSessionKey: string;
    completionRequesterSessionKey: string;
    completionRequesterDisplayKey: string;
};
/** Normalizes requester/completion owner aliases into internal and display session keys. */
export declare function resolveSubagentSpawnOwnership(params: {
    cfg: OpenClawConfig;
    agentSessionKey?: string;
    completionOwnerKey?: string;
}): SubagentSpawnOwnership;
