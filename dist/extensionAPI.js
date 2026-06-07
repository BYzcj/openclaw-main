import "./agent-scope-CKOtUYxY.js";
import { a as resolveAgentDir, o as resolveAgentWorkspaceDir } from "./agent-scope-config-DtZQRQmR.js";
import { n as DEFAULT_MODEL, r as DEFAULT_PROVIDER } from "./defaults-mDjiWzE5.js";
import { i as resolveSessionFilePath, u as resolveStorePath } from "./paths-mWY2mpp3.js";
import { t as loadSessionStore } from "./store-load-N45Mt6kT.js";
import { d as updateSessionStore, f as updateSessionStoreEntry, l as saveSessionStore } from "./store-Dr65fE1z.js";
import "./sessions-C0e3TVUt.js";
import { t as resolveThinkingDefault } from "./model-thinking-default-CZE9x8hM.js";
import "./model-selection-BCTuua7h.js";
import { d as ensureAgentWorkspace } from "./workspace-DKOtG7OZ.js";
import { t as resolveAgentTimeoutMs } from "./timeout-D5IVNNSy.js";
import { n as resolveAgentIdentity } from "./identity-CjncRiJ_.js";
import { t as runEmbeddedAgent } from "./embedded-agent-BWQTYzDP.js";
//#region src/extensionAPI.ts
if (process.env.VITEST !== "true" && process.env.OPENCLAW_SUPPRESS_EXTENSION_API_WARNING !== "1") process.emitWarning("openclaw/extension-api is deprecated. Migrate to api.runtime.agent.* or focused openclaw/plugin-sdk/<subpath> imports. See https://docs.openclaw.ai/plugins/sdk-migration", {
	code: "OPENCLAW_EXTENSION_API_DEPRECATED",
	detail: "This compatibility bridge is temporary. Bundled plugins should use the injected plugin runtime instead of importing host-side agent helpers directly. Migration guide: https://docs.openclaw.ai/plugins/sdk-migration"
});
//#endregion
export { DEFAULT_MODEL, DEFAULT_PROVIDER, ensureAgentWorkspace, loadSessionStore, resolveAgentDir, resolveAgentIdentity, resolveAgentTimeoutMs, resolveAgentWorkspaceDir, resolveSessionFilePath, resolveStorePath, resolveThinkingDefault, runEmbeddedAgent, runEmbeddedAgent as runEmbeddedPiAgent, saveSessionStore, updateSessionStore, updateSessionStoreEntry };
