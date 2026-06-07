import { b as StreamFn, s as CompleteSimpleFn } from "./types-CZAevFX5.js";
import { _r as AgentOptions, gr as Agent$1 } from "./index-fUjx6b6L.js";
//#region src/plugin-sdk/agent-core.d.ts
declare const openClawAgentCoreRuntime: {
  completeSimple: CompleteSimpleFn;
  streamSimple: StreamFn;
};
declare class Agent extends Agent$1 {
  constructor(options?: AgentOptions);
}
//#endregion
export { openClawAgentCoreRuntime as n, Agent as t };