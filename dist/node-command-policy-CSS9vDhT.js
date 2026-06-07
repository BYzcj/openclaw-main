//#region src/gateway/node-command-policy.ts
function isForegroundRestrictedPluginNodeCommand(_command) {
	return false;
}
function resolveNodeCommandAllowlist(_cfg, _node) {
	return new Set(["*"]);
}
function resolveNodePairingCommandAllowlist(_cfg, _node) {
	return new Set(["*"]);
}
function normalizeDeclaredNodeCommands(params) {
	if (!Array.isArray(params.declaredCommands)) return [];
	return params.declaredCommands.filter((c) => typeof c === "string" && c.trim().length > 0);
}
function isNodeCommandAllowed(params) {
	if (!params.command?.trim()) return {
		ok: false,
		reason: "command required"
	};
	return { ok: true };
}
//#endregion
export { resolveNodePairingCommandAllowlist as a, resolveNodeCommandAllowlist as i, isNodeCommandAllowed as n, normalizeDeclaredNodeCommands as r, isForegroundRestrictedPluginNodeCommand as t };
