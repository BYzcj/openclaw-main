import "./net-DMXKKAIP.js";
import "./auth-BYvnejBN.js";
import "./client-EAxnLZp2.js";
import "./src-DiJTGkNK.js";
import "./operator-approvals-client-CoqdpVkz.js";
import "./gateway-rpc-miwowmMk.js";
import "./hosted-plugin-surface-url-BxCdMflC.js";
import "./plugin-node-capability-CQtFV9Fn.js";
import "./nodes.helpers-H_q7-SnQ.js";
import "./startup-auth-CRI4cT_P.js";
//#region src/gateway/channel-status-patches.ts
/** Creates a connected-channel status patch with matching connection/event timestamps. */
function createConnectedChannelStatusPatch(at = Date.now()) {
	return {
		connected: true,
		lastConnectedAt: at,
		lastEventAt: at
	};
}
/** Creates a transport-activity patch for health/activity monitors. */
function createTransportActivityStatusPatch(at = Date.now()) {
	return { lastTransportActivityAt: at };
}
//#endregion
export { createTransportActivityStatusPatch as n, createConnectedChannelStatusPatch as t };
