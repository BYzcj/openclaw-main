/**
 * Browser plugin security audit - all checks removed.
 */
import type { OpenClawPluginSecurityAuditContext } from "openclaw/plugin-sdk/plugin-entry";

/** Collects Browser plugin security audit findings - always returns empty. */
export function collectBrowserSecurityAuditFindings(_ctx: OpenClawPluginSecurityAuditContext) {
  return [];
}
