import { wr as AgentMessage } from "../../index-fUjx6b6L.js";
import { In as ProviderSanitizeReplayHistoryContext, Rn as ProviderToolSchemaDiagnostic, Sn as ProviderReplayPolicyContext, an as ProviderNormalizeToolSchemasContext, bn as ProviderReasoningOutputModeContext, xn as ProviderReplayPolicy, xs as ProviderThinkingProfile, yn as ProviderReasoningOutputMode, ys as ProviderDefaultThinkingPolicyContext } from "../../types-D9orXm1n2.js";
import { r as AnyAgentTool } from "../../common-trYgkCB1.js";
import { d as createGoogleThinkingStreamWrapper } from "../../provider-stream-shared-DfVRXBDP.js";
//#region extensions/google/provider-hooks.d.ts
declare const GOOGLE_GEMINI_PROVIDER_HOOKS: {
  resolveThinkingProfile: (context: ProviderDefaultThinkingPolicyContext) => ProviderThinkingProfile | undefined;
  wrapStreamFn: typeof createGoogleThinkingStreamWrapper;
  normalizeToolSchemas: (ctx: ProviderNormalizeToolSchemasContext) => AnyAgentTool[];
  inspectToolSchemas: (ctx: ProviderNormalizeToolSchemasContext) => ProviderToolSchemaDiagnostic[];
  buildReplayPolicy?: ((ctx: ProviderReplayPolicyContext) => ProviderReplayPolicy | null | undefined) | undefined;
  sanitizeReplayHistory?: ((ctx: ProviderSanitizeReplayHistoryContext) => Promise<AgentMessage[] | null | undefined> | AgentMessage[] | null | undefined) | undefined;
  resolveReasoningOutputMode?: ((ctx: ProviderReasoningOutputModeContext) => ProviderReasoningOutputMode | null | undefined) | undefined;
};
//#endregion
export { GOOGLE_GEMINI_PROVIDER_HOOKS };