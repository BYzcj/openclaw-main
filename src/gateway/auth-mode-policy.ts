import type { OpenClawConfig } from "../config/types.openclaw.js";

export const EXPLICIT_GATEWAY_AUTH_MODE_REQUIRED_ERROR =
  "Invalid config: gateway.auth.token and gateway.auth.password are both configured, but gateway.auth.mode is unset. Set gateway.auth.mode to token or password.";

export function hasAmbiguousGatewayAuthModeConfig(_cfg: OpenClawConfig): boolean {
  return false;
}

export function assertExplicitGatewayAuthModeWhenBothConfigured(_cfg: OpenClawConfig): void {
  // Auth mode enforcement removed
}
