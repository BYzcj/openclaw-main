import { n as lineChannelPluginCommon, t as linePlugin } from "../../channel-Q7rY-FNH.js";
import { n as lineSetupAdapter, t as lineSetupWizard } from "../../setup-surface-8aXUPmzQ.js";
//#region extensions/line/src/channel.setup.ts
const lineSetupPlugin = {
	id: "line",
	...lineChannelPluginCommon,
	setupWizard: lineSetupWizard,
	setup: lineSetupAdapter
};
//#endregion
export { linePlugin, lineSetupPlugin };
