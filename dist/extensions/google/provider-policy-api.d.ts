import { f as ModelProviderConfig } from "../../types.models-DD_7UIni.js";
import { xs as ProviderThinkingProfile, ys as ProviderDefaultThinkingPolicyContext } from "../../types-D9orXm1n2.js";
//#region extensions/google/provider-policy-api.d.ts
declare function normalizeConfig(params: {
  provider: string;
  providerConfig: ModelProviderConfig;
}): ModelProviderConfig;
declare function resolveThinkingProfile(context: ProviderDefaultThinkingPolicyContext): ProviderThinkingProfile | undefined;
//#endregion
export { normalizeConfig, resolveThinkingProfile };