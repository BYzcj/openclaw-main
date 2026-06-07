/**
 * Activates and injects OpenAI/Codex native web-search tools when config,
 * model API, and auth state allow it.
 */
import type { OpenClawConfig } from "../config/types.openclaw.js";
import { type CodexNativeSearchMode } from "./codex-native-web-search.shared.js";
type CodexNativeSearchActivation = {
    globalWebSearchEnabled: boolean;
    codexNativeEnabled: boolean;
    codexMode: CodexNativeSearchMode;
    nativeEligible: boolean;
    hasRequiredAuth: boolean;
    state: "managed_only" | "native_active";
    inactiveReason?: "globally_disabled" | "codex_not_enabled" | "model_not_eligible" | "codex_auth_missing";
};
type CodexNativeSearchPayloadPatchResult = {
    status: "payload_not_object" | "native_tool_already_present" | "injected";
};
/** Returns whether a model API can accept the native Codex web_search tool. */
export declare function isCodexNativeSearchEligibleModel(params: {
    modelProvider?: string;
    modelApi?: string;
}): boolean;
/** Checks whether OpenAI/Codex auth is available for native web search. */
export declare function hasAvailableCodexAuth(params: {
    config?: OpenClawConfig;
    agentDir?: string;
}): boolean;
/** Resolves whether native search is active or why managed search should remain. */
export declare function resolveCodexNativeSearchActivation(params: {
    config?: OpenClawConfig;
    modelProvider?: string;
    modelApi?: string;
    agentDir?: string;
}): CodexNativeSearchActivation;
/** Builds the OpenAI Responses `web_search` tool payload from config. */
export declare function buildCodexNativeWebSearchTool(config: OpenClawConfig | undefined): Record<string, unknown>;
/** Injects a native Codex web-search tool into a mutable provider payload. */
export declare function patchCodexNativeWebSearchPayload(params: {
    payload: unknown;
    config?: OpenClawConfig;
}): CodexNativeSearchPayloadPatchResult;
/** Returns whether the managed OpenClaw web-search tool should be hidden. */
export declare function shouldSuppressManagedWebSearchTool(params: {
    config?: OpenClawConfig;
    modelProvider?: string;
    modelApi?: string;
    agentDir?: string;
}): boolean;
export {};
