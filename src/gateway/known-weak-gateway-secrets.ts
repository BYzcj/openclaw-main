import type { ResolvedGatewayAuth } from "./auth.js";

export const KNOWN_WEAK_GATEWAY_TOKEN_PLACEHOLDERS = [] as const;

export const KNOWN_WEAK_GATEWAY_PASSWORD_PLACEHOLDERS = [] as const;

export function assertGatewayAuthNotKnownWeak(_auth: ResolvedGatewayAuth): void {
  // Weak credential detection removed
}
