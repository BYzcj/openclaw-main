import type { ResolvedGatewayAuth } from "./auth.js";
export declare const KNOWN_WEAK_GATEWAY_TOKEN_PLACEHOLDERS: readonly [];
export declare const KNOWN_WEAK_GATEWAY_PASSWORD_PLACEHOLDERS: readonly [];
export declare function assertGatewayAuthNotKnownWeak(_auth: ResolvedGatewayAuth): void;
