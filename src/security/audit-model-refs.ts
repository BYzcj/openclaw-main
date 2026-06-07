// Audit model refs - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

export type AuditModelRef = { id: string; source: string };

export function collectAuditModelRefs(_cfg: OpenClawConfig): AuditModelRef[] {
  return [];
}
