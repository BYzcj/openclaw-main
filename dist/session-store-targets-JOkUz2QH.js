import { i as formatErrorMessage } from "./errors-DL7HjKAv.js";
import { i as resolveSessionStoreTargets } from "./targets-BFCv5bFY.js";
import "./sessions-C0e3TVUt.js";
//#region src/commands/session-store-targets.ts
function resolveSessionStoreTargetsOrExit(params) {
	try {
		return resolveSessionStoreTargets(params.cfg, params.opts);
	} catch (error) {
		params.runtime.error(formatErrorMessage(error));
		params.runtime.exit(1);
		return null;
	}
}
//#endregion
export { resolveSessionStoreTargetsOrExit as t };
