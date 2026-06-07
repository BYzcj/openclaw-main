import { a as createGoogleThinkingStreamWrapper } from "./provider-stream-shared-CUf6JvRN.js";
import { a as buildProviderReplayFamilyHooks } from "./provider-model-shared-J14UAIsN.js";
import { n as buildProviderToolCompatFamilyHooks } from "./provider-tools-VmwDm8UA.js";
import "./thinking-api-CPNhyM53.js";
import { u as resolveGoogleThinkingProfile } from "./provider-policy-DF0Ul4Rv.js";
//#region extensions/google/provider-hooks.ts
const GOOGLE_GEMINI_PROVIDER_HOOKS = {
	...buildProviderReplayFamilyHooks({ family: "google-gemini" }),
	...buildProviderToolCompatFamilyHooks("gemini"),
	resolveThinkingProfile: (context) => resolveGoogleThinkingProfile(context),
	wrapStreamFn: createGoogleThinkingStreamWrapper
};
//#endregion
export { GOOGLE_GEMINI_PROVIDER_HOOKS as t };
