import type { ResponseCreateParamsStreaming, ResponseInput, ResponseStreamEvent } from "openai/resources/responses/responses.js";
import type { Api, AssistantMessage, Context, Model, SimpleStreamOptions, StreamOptions, Usage } from "../types.js";
import type { AssistantMessageEventStream } from "../utils/event-stream.js";
import { convertResponsesTools } from "./openai-responses-tools.js";
export interface OpenAIResponsesStreamOptions {
    serviceTier?: ResponseCreateParamsStreaming["service_tier"];
    resolveServiceTier?: (responseServiceTier: ResponseCreateParamsStreaming["service_tier"] | undefined, requestServiceTier: ResponseCreateParamsStreaming["service_tier"] | undefined) => ResponseCreateParamsStreaming["service_tier"] | undefined;
    applyServiceTierPricing?: (usage: Usage, serviceTier: ResponseCreateParamsStreaming["service_tier"] | undefined) => void;
}
export interface ConvertResponsesMessagesOptions {
    includeSystemPrompt?: boolean;
    replayResponsesItemIds?: boolean;
}
export { convertResponsesTools };
export type { ConvertResponsesToolsOptions } from "./openai-responses-tools.js";
type ResponsesRequestOptions = {
    signal?: AbortSignal;
    timeout?: number;
    maxRetries?: number;
};
type ResponsesStreamRequest = {
    withResponse(): Promise<{
        data: AsyncIterable<ResponseStreamEvent>;
        response: Response;
    }>;
};
type ResponsesStreamClient = {
    responses: {
        create(params: ResponseCreateParamsStreaming, options: ResponsesRequestOptions): ResponsesStreamRequest;
    };
};
type ResponsesLifecycleStreamOptions = Pick<StreamOptions, "signal" | "timeoutMs" | "maxRetries" | "onPayload" | "onResponse">;
export type ResponsesReasoningEffort = "minimal" | "low" | "medium" | "high" | "xhigh";
export type ResponsesReasoningSummary = "auto" | "detailed" | "concise" | null;
type ResponsesCommonParamsOptions = Pick<StreamOptions, "maxTokens" | "temperature"> & {
    reasoningEffort?: ResponsesReasoningEffort;
    reasoningSummary?: ResponsesReasoningSummary;
};
export declare function convertResponsesMessages<TApi extends Api>(model: Model<TApi>, context: Context, allowedToolCallProviders: ReadonlySet<string>, options?: ConvertResponsesMessagesOptions): ResponseInput;
export declare function createResponsesAssistantOutput<TApi extends Api>(model: Model<TApi>, api?: Api): AssistantMessage;
export declare function resolveResponsesReasoningEffort<TApi extends Api>(model: Model<TApi>, reasoning: SimpleStreamOptions["reasoning"] | undefined): ResponsesReasoningEffort | undefined;
export declare function applyCommonResponsesParams<TApi extends Api>(params: ResponseCreateParamsStreaming, model: Model<TApi>, context: Context, options?: ResponsesCommonParamsOptions, config?: {
    setDefaultReasoningOff?: boolean;
}): void;
export declare function runResponsesStreamLifecycle<TApi extends Api>(params: {
    stream: AssistantMessageEventStream;
    model: Model<TApi>;
    output: AssistantMessage;
    options?: ResponsesLifecycleStreamOptions;
    createClient: () => ResponsesStreamClient;
    buildParams: () => ResponseCreateParamsStreaming;
    processStreamOptions?: OpenAIResponsesStreamOptions;
    formatError: (error: unknown) => string;
}): Promise<void>;
export declare function processResponsesStream<TApi extends Api>(openaiStream: AsyncIterable<ResponseStreamEvent>, output: AssistantMessage, stream: AssistantMessageEventStream, model: Model<TApi>, options?: OpenAIResponsesStreamOptions): Promise<void>;
