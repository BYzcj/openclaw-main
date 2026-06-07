import { t as tryDispatchAcpReplyHook } from "../../acp-runtime-backend-CMXbdFM6.js";
import { t as createAcpxRuntimeService } from "../../register.runtime-CziUKsm2.js";
//#region extensions/acpx/index.ts
/**
* ACPX runtime plugin entry. It registers the embedded ACP backend service and
* wires reply-dispatch hooks into the plugin SDK runtime.
*/
const plugin = {
	id: "acpx",
	name: "ACPX Runtime",
	description: "Embedded ACP runtime backend with plugin-owned session and transport management.",
	register(api) {
		api.registerService(createAcpxRuntimeService({ pluginConfig: api.pluginConfig }));
		api.on("reply_dispatch", tryDispatchAcpReplyHook);
	}
};
//#endregion
export { plugin as default };
