import { cn as ProviderPlugin } from "./types-D9orXm1n2.js";
//#region extensions/openai/openai-provider.d.ts
declare function buildOpenAIProvider(): ProviderPlugin;
/** @deprecated Use buildOpenAIProvider; OpenAI Codex is now an OpenAI auth/transport mode. */
declare function buildOpenAICodexProviderPlugin(): ProviderPlugin;
//#endregion
export { buildOpenAIProvider as n, buildOpenAICodexProviderPlugin as t };