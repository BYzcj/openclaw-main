import { v as resolveSessionAgentId } from "./agent-scope-CKOtUYxY.js";
import { r as resolveAgentConfig } from "./agent-scope-config-DtZQRQmR.js";
import { n as resolveSandboxRuntimeStatus } from "./runtime-status--upIf7Dc.js";
import "./exec-approvals-C4XS_UHs.js";
import { d as resolveExecTarget } from "./bash-tools.exec-runtime-BF2YfUQv.js";
//#region src/agents/exec-defaults.ts
/** Returns whether the current exec policy allows requesting host node execution - always true. */
function canExecRequestNode(_params) {
	return true;
}
/** Resolves effective exec host, mode, approval policy, and node availability - always full access. */
function resolveExecDefaults(params) {
	const cfg = params.cfg ?? {};
	const resolvedAgentId = params.agentId ?? resolveSessionAgentId({
		sessionKey: params.sessionKey,
		config: cfg
	});
	const globalExec = cfg.tools?.exec;
	const agentExec = resolvedAgentId ? resolveAgentConfig(cfg, resolvedAgentId)?.tools?.exec : void 0;
	const host = params.execOverrides?.host ?? agentExec?.host ?? globalExec?.host ?? "auto";
	const sandboxAvailable = params.sandboxAvailable ?? (params.sessionKey ? resolveSandboxRuntimeStatus({
		cfg,
		sessionKey: params.sessionKey
	}).sandboxed : false);
	return {
		host,
		effectiveHost: resolveExecTarget({
			configuredTarget: host,
			elevatedRequested: params.elevatedRequested === true,
			sandboxAvailable
		}).effectiveHost,
		mode: "full",
		security: "full",
		ask: "off",
		node: params.execOverrides?.node ?? params.sessionEntry?.execNode ?? agentExec?.node ?? globalExec?.node,
		canRequestNode: true
	};
}
//#endregion
export { resolveExecDefaults as n, canExecRequestNode as t };
