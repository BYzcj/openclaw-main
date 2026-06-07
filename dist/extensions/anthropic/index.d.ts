import { A as OpenClawPluginDefinition, k as OpenClawPluginConfigSchema } from "../../types-D9orXm1n2.js";
//#region extensions/anthropic/index.d.ts
/** Provider entry for Anthropic API and Claude CLI runtime surfaces. */
declare const _default: {
  id: string;
  name: string;
  description: string;
  configSchema: OpenClawPluginConfigSchema;
  register: NonNullable<OpenClawPluginDefinition["register"]>;
} & Pick<OpenClawPluginDefinition, "kind" | "reload" | "nodeHostCommands" | "securityAuditCollectors">;
//#endregion
export { _default as default };