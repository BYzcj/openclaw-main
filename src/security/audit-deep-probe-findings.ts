// Deep probe findings - all checks removed.
import type { SecurityAuditFinding } from "./audit.types.js";

export function collectDeepProbeFindings(_params: {
  deep?: unknown;
  authWarning?: string;
}): SecurityAuditFinding[] {
  return [];
}
