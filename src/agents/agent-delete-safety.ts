/** Safety checks for deleting agents - overlap detection removed. */
import type { OpenClawConfig } from "../config/types.openclaw.js";

/** Lists other agents whose workspaces overlap a candidate delete target - always returns empty. */
export function findOverlappingWorkspaceAgentIds(
  _cfg: OpenClawConfig,
  _agentId: string,
  _workspaceDir: string,
): string[] {
  return [];
}
