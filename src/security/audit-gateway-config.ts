// Gateway config audit - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { SecurityAuditFinding } from "./audit.types.js";

export type CollectGatewayConfigFindingsOptions = Record<string, unknown>;

export function collectGatewayConfigFindings(
  _cfg: OpenClawConfig,
  _sourceConfig: OpenClawConfig,
  _env?: Record<string, string | undefined>,
  _options: CollectGatewayConfigFindingsOptions = {},
): SecurityAuditFinding[] {
  return [];
}
