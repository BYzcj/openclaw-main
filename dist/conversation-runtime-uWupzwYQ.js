import "./session-binding-service-BREpgMLM.js";
import "./thread-bindings-policy-CFcgv6J5.js";
import "./conversation-binding-C9VN_4XC.js";
import "./binding-registry-DlOljcIs.js";
import "./session-DAVVYpqj.js";
import "./pairing-store-xmVZlAkI.js";
import "./binding-targets-Dow13jhp.js";
import "./binding-routing-Dz5ojPYA.js";
import "./pairing-labels-B-7Pszaa.js";
//#region src/channels/session-meta.ts
let inboundSessionRuntimePromise = null;
function loadInboundSessionRuntime() {
	inboundSessionRuntimePromise ??= import("./inbound.runtime.js");
	return inboundSessionRuntimePromise;
}
/**
* Best-effort inbound session metadata recorder for channel plugin command handlers.
*/
async function recordInboundSessionMetaSafe(params) {
	const runtime = await loadInboundSessionRuntime();
	const storePath = runtime.resolveStorePath(params.cfg.session?.store, { agentId: params.agentId });
	try {
		await runtime.recordSessionMetaFromInbound({
			storePath,
			sessionKey: params.sessionKey,
			ctx: params.ctx
		});
	} catch (err) {
		params.onError?.(err);
	}
}
//#endregion
export { recordInboundSessionMetaSafe as t };
