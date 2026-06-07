import { a as Model, i as Context, n as AssistantMessage, o as ProviderStreamOptions, r as AssistantMessageEventStreamContract, s as SimpleStreamOptions, t as Api } from "./index-rWvwS26w.mjs";

//#region packages/llm-runtime/src/stream.d.ts
/** Streams a provider turn through the registered implementation for the model API. */
declare function stream<TApi extends Api>(model: Model<TApi>, context: Context, options?: ProviderStreamOptions): AssistantMessageEventStreamContract;
/** Runs a provider turn and resolves the final assistant message result. */
declare function complete<TApi extends Api>(model: Model<TApi>, context: Context, options?: ProviderStreamOptions): Promise<AssistantMessage>;
/** Streams a simple provider turn through the registered implementation for the model API. */
declare function streamSimple<TApi extends Api>(model: Model<TApi>, context: Context, options?: SimpleStreamOptions): AssistantMessageEventStreamContract;
/** Runs a simple provider turn and resolves the final assistant message result. */
declare function completeSimple<TApi extends Api>(model: Model<TApi>, context: Context, options?: SimpleStreamOptions): Promise<AssistantMessage>;
//#endregion
export { complete, completeSimple, stream, streamSimple };