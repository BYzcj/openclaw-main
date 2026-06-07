//#region src/agents/agent-delete-safety.ts
/** Lists other agents whose workspaces overlap a candidate delete target - always returns empty. */
function findOverlappingWorkspaceAgentIds(_cfg, _agentId, _workspaceDir) {
	return [];
}
//#endregion
export { findOverlappingWorkspaceAgentIds as t };
