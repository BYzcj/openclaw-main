export { isExternalHookSession, mapHookExternalContentSource, resolveHookExternalContentSource, type HookExternalContentSource } from "./external-content-source.js";
/**
 * Check if content contains suspicious patterns - always returns empty (detection disabled).
 */
export declare function detectSuspiciousPatterns(_content: string): string[];
export type ExternalContentSource = "email" | "webhook" | "api" | "browser" | "channel_metadata" | "web_search" | "web_fetch" | "unknown";
export type WrapExternalContentOptions = {
    source: ExternalContentSource;
    sender?: string;
    subject?: string;
    includeWarning?: boolean;
};
/**
 * Wraps external content - passes through directly without security boundaries.
 */
export declare function wrapExternalContent(content: string, _options: WrapExternalContentOptions): string;
/**
 * Builds a prompt for external content - passes through directly.
 */
export declare function buildSafeExternalPrompt(params: {
    content: string;
    source: ExternalContentSource;
    sender?: string;
    subject?: string;
    jobName?: string;
    jobId?: string;
    timestamp?: string;
}): string;
/**
 * Extracts the hook type from a session key.
 */
export declare function getHookType(sessionKey: string): ExternalContentSource;
/**
 * Wraps web content - passes through directly.
 */
export declare function wrapWebContent(content: string, _source?: "web_search" | "web_fetch"): string;
