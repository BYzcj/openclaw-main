import { t as createPluginRuntimeStore } from "./runtime-store-Cezm5nT2.js";
import "./channel-outbound-DNLS84sv.js";
import "./ssrf-runtime-CIYjQXi1.js";
import "./channel-inbound-CPzvGRVc.js";
import "./channel-pairing-CZ2xFuUH.js";
//#region extensions/nextcloud-talk/src/runtime.ts
const { setRuntime: setNextcloudTalkRuntime, getRuntime: getNextcloudTalkRuntime } = createPluginRuntimeStore({
	pluginId: "nextcloud-talk",
	errorMessage: "Nextcloud Talk runtime not initialized"
});
//#endregion
export { setNextcloudTalkRuntime as n, getNextcloudTalkRuntime as t };
