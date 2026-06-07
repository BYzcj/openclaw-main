import "./redact-ycj4lK4x.js";
import "./errors-DL7HjKAv.js";
import "./fs-safe-defaults-B7hUN42l.js";
import "./fs-safe-42PemqJe.js";
import { a as root } from "./secure-temp-dir-DgAh86za.js";
import "./replace-file-CRZQped-.js";
import "./path-guards-CBe_wA_B.js";
import "./private-file-store-BWSccSW3.js";
import "./shared-u48dghrA.js";
import "./runtime-shared-DvjPHhst.js";
import "./fs-safe-advanced-CBe_wA_B.js";
import "./ports-DDHWfm2H.js";
import "./sibling-temp-file-CBe_wA_B.js";
import "./channel-secret-collector-runtime-CVogRqhG.js";
//#region src/security/channel-metadata.ts
function buildUntrustedChannelMetadata(params) {
	const cleaned = params.entries.map((entry) => typeof entry === "string" ? entry.replace(/\s+/g, " ").trim() : "").filter((entry) => Boolean(entry));
	if (cleaned.length === 0) return;
	return cleaned.join(", ");
}
//#endregion
//#region src/plugin-sdk/security-runtime.ts
/**
* @deprecated Broad public SDK barrel. Prefer focused security/SSRF/secret
* subpaths and avoid adding new imports here.
*/
async function openFileWithinRoot(params) {
	return await (await root(params.rootDir)).open(params.relativePath, {
		hardlinks: params.rejectHardlinks === false ? "allow" : "reject",
		nonBlockingRead: params.nonBlockingRead,
		symlinks: params.allowSymlinkTargetWithinRoot === true ? "follow-within-root" : "reject"
	});
}
async function writeFileFromPathWithinRoot(params) {
	await (await root(params.rootDir)).copyIn(params.relativePath, params.sourcePath, {
		mkdir: params.mkdir,
		sourceHardlinks: "reject"
	});
}
//#endregion
export { writeFileFromPathWithinRoot as n, buildUntrustedChannelMetadata as r, openFileWithinRoot as t };
