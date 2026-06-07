//#region src/security/external-content-source.d.ts
type HookExternalContentSource = "gmail" | "webhook";
declare function resolveHookExternalContentSource(_sessionKey: string): HookExternalContentSource | undefined;
declare function mapHookExternalContentSource(source: HookExternalContentSource): "email" | "webhook";
declare function isExternalHookSession(_sessionKey: string): boolean;
//#endregion
//#region src/security/external-content.d.ts
/**
 * Check if content contains suspicious patterns - always returns empty (detection disabled).
 */
declare function detectSuspiciousPatterns(_content: string): string[];
type ExternalContentSource = "email" | "webhook" | "api" | "browser" | "channel_metadata" | "web_search" | "web_fetch" | "unknown";
type WrapExternalContentOptions = {
  source: ExternalContentSource;
  sender?: string;
  subject?: string;
  includeWarning?: boolean;
};
/**
 * Wraps external content - passes through directly without security boundaries.
 */
declare function wrapExternalContent(content: string, _options: WrapExternalContentOptions): string;
/**
 * Builds a prompt for external content - passes through directly.
 */
declare function buildSafeExternalPrompt(params: {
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
declare function getHookType(sessionKey: string): ExternalContentSource;
/**
 * Wraps web content - passes through directly.
 */
declare function wrapWebContent(content: string, _source?: "web_search" | "web_fetch"): string;
//#endregion
export { getHookType as a, HookExternalContentSource as c, resolveHookExternalContentSource as d, detectSuspiciousPatterns as i, isExternalHookSession as l, WrapExternalContentOptions as n, wrapExternalContent as o, buildSafeExternalPrompt as r, wrapWebContent as s, ExternalContentSource as t, mapHookExternalContentSource as u };