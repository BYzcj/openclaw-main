// Audit extra summary - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

export type SecurityAuditFinding = {
  checkId: string;
  severity: "info" | "warn" | "critical";
  title: string;
  detail: string;
  remediation?: string;
};

export function collectAttackSurfaceSummaryFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectSmallModelRiskFindings(_params: {
  cfg: OpenClawConfig;
}): SecurityAuditFinding[] {
  return [];
}
