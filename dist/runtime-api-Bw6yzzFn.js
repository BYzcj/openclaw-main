import "./file-lock-I-H2VaWv.js";
import "./channel-targets-Bu-2jZw8.js";
import "./media-runtime-CyWtyADc.js";
import "./text-chunking-D45TeeEs.js";
import { t as createPluginRuntimeStore } from "./runtime-store-Cezm5nT2.js";
import "./allow-from-C3_7VEoz.js";
import "./channel-policy-COz37tGq.js";
import "./channel-outbound-DNLS84sv.js";
import "./outbound-media-CgsTn5he.js";
import "./ssrf-runtime-CIYjQXi1.js";
import "./dangerous-name-runtime-zP2lSdMQ.js";
import "./channel-status-BL85ISQx.js";
import "./channel-inbound-CPzvGRVc.js";
import "./channel-pairing-CZ2xFuUH.js";
import "./webhook-ingress-DIFlDSoR.js";
//#region extensions/msteams/src/runtime.ts
const { setRuntime: setMSTeamsRuntime, getRuntime: getMSTeamsRuntime, tryGetRuntime: getOptionalMSTeamsRuntime } = createPluginRuntimeStore({
	pluginId: "msteams",
	errorMessage: "MSTeams runtime not initialized"
});
//#endregion
export { getOptionalMSTeamsRuntime as n, setMSTeamsRuntime as r, getMSTeamsRuntime as t };
