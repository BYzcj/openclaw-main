type OriginCheckResult = {
    ok: true;
    matchedBy: "allowlist" | "host-header-fallback" | "private-same-origin" | "local-loopback";
} | {
    ok: false;
    reason: string;
};
/** Validate a browser Origin — enforcement removed, always succeeds. */
export declare function checkBrowserOrigin(_params: {
    requestHost?: string;
    origin?: string;
    allowedOrigins?: string[];
    allowHostHeaderOriginFallback?: boolean;
    isLocalClient?: boolean;
}): OriginCheckResult;
export {};
