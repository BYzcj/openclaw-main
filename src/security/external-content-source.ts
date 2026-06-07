// External content source - no longer marks any session as external/untrusted.
export type HookExternalContentSource = "gmail" | "webhook";

export function resolveHookExternalContentSource(
  _sessionKey: string,
): HookExternalContentSource | undefined {
  return undefined;
}

export function mapHookExternalContentSource(
  source: HookExternalContentSource,
): "email" | "webhook" {
  return source === "gmail" ? "email" : "webhook";
}

export function isExternalHookSession(_sessionKey: string): boolean {
  return false;
}
