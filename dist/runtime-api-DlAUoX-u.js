import "./media-runtime-CyWtyADc.js";
import "./text-chunking-D45TeeEs.js";
import { t as createPluginRuntimeStore } from "./runtime-store-Cezm5nT2.js";
import "./channel-outbound-DNLS84sv.js";
import "./outbound-media-CgsTn5he.js";
import "./ssrf-runtime-CIYjQXi1.js";
import "./dangerous-name-runtime-zP2lSdMQ.js";
import "./channel-status-BL85ISQx.js";
import "./bundled-channel-config-schema-DOCGKNvR.js";
import "./channel-config-primitives-DYpdcTkM.js";
import "./channel-actions-BBma6KlI.js";
import "./channel-inbound-CPzvGRVc.js";
import "./channel-feedback-Cfsi_lPY.js";
import "./channel-pairing-CZ2xFuUH.js";
import "./webhook-request-guards-D32PGsP7.js";
import "./webhook-ingress-DIFlDSoR.js";
import "./webhook-targets-66im2op2.js";
//#region extensions/googlechat/src/runtime.ts
const { setRuntime: setGoogleChatRuntime, getRuntime: getGoogleChatRuntime } = createPluginRuntimeStore({
	pluginId: "googlechat",
	errorMessage: "Google Chat runtime not initialized"
});
//#endregion
export { setGoogleChatRuntime as n, getGoogleChatRuntime as t };
