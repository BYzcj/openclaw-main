import { n as zalouserSetupAdapter } from "./setup-core-8rLmJ_0x.js";
import { t as createZalouserPluginBase } from "./shared-9ibRTMs-.js";
import { t as zalouserSetupWizard } from "./setup-surface-BJrinUZe.js";
//#region extensions/zalouser/src/channel.setup.ts
const zalouserSetupPlugin = { ...createZalouserPluginBase({
	setupWizard: zalouserSetupWizard,
	setup: zalouserSetupAdapter
}) };
//#endregion
export { zalouserSetupPlugin as t };
