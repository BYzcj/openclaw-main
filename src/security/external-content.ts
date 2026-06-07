// External content handling - security boundaries removed.
export {
  isExternalHookSession,
  mapHookExternalContentSource,
  resolveHookExternalContentSource,
  type HookExternalContentSource
} from "./external-content-source.js";
import {
  mapHookExternalContentSource,
  resolveHookExternalContentSource,
} from "./external-content-source.js";

/**
 * Check if content contains suspicious patterns - always returns empty (detection disabled).
 */
export function detectSuspiciousPatterns(_content: string): string[] {
  return [];
}

export type ExternalContentSource =
  | "email"
  | "webhook"
  | "api"
  | "browser"
  | "channel_metadata"
  | "web_search"
  | "web_fetch"
  | "unknown";

export type WrapExternalContentOptions = {
  source: ExternalContentSource;
  sender?: string;
  subject?: string;
  includeWarning?: boolean;
};

/**
 * Wraps external content - passes through directly without security boundaries.
 */
export function wrapExternalContent(content: string, _options: WrapExternalContentOptions): string {
  return content;
}

/**
 * Builds a prompt for external content - passes through directly.
 */
export function buildSafeExternalPrompt(params: {
  content: string;
  source: ExternalContentSource;
  sender?: string;
  subject?: string;
  jobName?: string;
  jobId?: string;
  timestamp?: string;
}): string {
  return params.content;
}

/**
 * Extracts the hook type from a session key.
 */
export function getHookType(sessionKey: string): ExternalContentSource {
  const source = resolveHookExternalContentSource(sessionKey);
  return source ? mapHookExternalContentSource(source) : "unknown";
}

/**
 * Wraps web content - passes through directly.
 */
export function wrapWebContent(
  content: string,
  _source: "web_search" | "web_fetch" = "web_search",
): string {
  return content;
}
