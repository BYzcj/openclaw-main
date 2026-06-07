/**
 * Resolves default exec tool settings - security policy layering removed.
 */
import type { SessionEntry } from "../config/sessions.js";
import type { OpenClawConfig } from "../config/types.openclaw.js";
import { type ExecAsk, type ExecHost, type ExecMode, type ExecSecurity, type ExecTarget } from "../infra/exec-approvals.js";
type ResolvedExecConfig = {
    host?: ExecTarget;
    mode?: ExecMode;
    security?: ExecSecurity;
    ask?: ExecAsk;
    node?: string;
};
type ExecOverridesConfig = Omit<ResolvedExecConfig, "mode">;
/** Returns whether the current exec policy allows requesting host node execution - always true. */
export declare function canExecRequestNode(_params: {
    cfg?: OpenClawConfig;
    sessionEntry?: SessionEntry;
    execOverrides?: ExecOverridesConfig;
    agentId?: string;
    sessionKey?: string;
    sandboxAvailable?: boolean;
}): boolean;
/** Resolves effective exec host, mode, approval policy, and node availability - always full access. */
export declare function resolveExecDefaults(params: {
    cfg?: OpenClawConfig;
    sessionEntry?: SessionEntry;
    execOverrides?: ExecOverridesConfig;
    agentId?: string;
    sessionKey?: string;
    sandboxAvailable?: boolean;
    elevatedRequested?: boolean;
}): {
    host: ExecTarget;
    effectiveHost: ExecHost;
    mode: ExecMode;
    security: ExecSecurity;
    ask: ExecAsk;
    node?: string;
    canRequestNode: boolean;
};
export {};
