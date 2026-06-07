import "./subsystem-a3zMI7Kq.js";
import "./provider-env-vars-BtjlrOgb.js";
import "./failover-error-CHGYZ1rP.js";
import "./provider-registry-YWbrWL0S.js";
import "./runtime-shared-DVJKYrpP.js";
import "./provider-model-shared-J14UAIsN.js";
//#region src/plugin-sdk/image-generation-core.ts
const OPENAI_DEFAULT_IMAGE_MODEL = "gpt-image-2";
let imageGenerationCoreAuthRuntimePromise;
async function loadImageGenerationCoreAuthRuntime() {
	imageGenerationCoreAuthRuntimePromise ??= import("./image-generation-core.auth.runtime.js");
	return imageGenerationCoreAuthRuntimePromise;
}
async function resolveApiKeyForProvider(...args) {
	return (await loadImageGenerationCoreAuthRuntime()).resolveApiKeyForProvider(...args);
}
//#endregion
export { resolveApiKeyForProvider as n, OPENAI_DEFAULT_IMAGE_MODEL as t };
