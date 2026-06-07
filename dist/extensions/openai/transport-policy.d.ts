import { Bn as ProviderTransportTurnState, Nn as ProviderResolveWebSocketSessionPolicyContext, Un as ProviderWebSocketSessionPolicy, jn as ProviderResolveTransportTurnStateContext } from "../../types-D9orXm1n2.js";
//#region extensions/openai/transport-policy.d.ts
declare function resolveOpenAITransportTurnState(ctx: ProviderResolveTransportTurnStateContext): ProviderTransportTurnState | undefined;
declare function resolveOpenAIWebSocketSessionPolicy(ctx: ProviderResolveWebSocketSessionPolicyContext): ProviderWebSocketSessionPolicy | undefined;
//#endregion
export { resolveOpenAITransportTurnState, resolveOpenAIWebSocketSessionPolicy };