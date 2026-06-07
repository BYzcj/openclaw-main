// Channel security audit - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { SecurityAuditFinding } from "./audit.types.js";

export async function collectChannelSecurityFindings(_params: {
  cfg: OpenClawConfig;
  sourceConfig?: OpenClawConfig;
  plugins: unknown[];
}): Promise<SecurityAuditFinding[]> {
  return [];
}
