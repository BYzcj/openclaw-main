import { i as OpenClawConfig } from "../../types.openclaw-CNqesHft.js";
import { h as ProviderRequestCapability } from "../../provider-request-config-CmRzMgsD.js";
import { s as AuthProfileStore } from "../../types-DmWq-qci.js";
import { h as resolveProviderHttpRequestConfig } from "../../provider-http-sJzTsro1.js";
//#region extensions/fal/http-config.d.ts
type FalAuthenticatedRequest = {
  cfg?: OpenClawConfig;
  agentDir?: string;
  authStore?: AuthProfileStore;
};
declare function resolveFalHttpRequestConfig(params: {
  req: FalAuthenticatedRequest;
  baseUrl?: string;
  capability: ProviderRequestCapability;
}): Promise<ReturnType<typeof resolveProviderHttpRequestConfig>>;
//#endregion
export { resolveFalHttpRequestConfig };