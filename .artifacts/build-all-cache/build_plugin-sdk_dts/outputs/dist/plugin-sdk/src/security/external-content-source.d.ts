export type HookExternalContentSource = "gmail" | "webhook";
export declare function resolveHookExternalContentSource(_sessionKey: string): HookExternalContentSource | undefined;
export declare function mapHookExternalContentSource(source: HookExternalContentSource): "email" | "webhook";
export declare function isExternalHookSession(_sessionKey: string): boolean;
