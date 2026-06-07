import type { AgentMessage } from "../../runtime/index.js";
import type { RuntimeContextCustomMessage } from "./runtime-context-prompt.js";
/**
 * Removes transcript-only metadata before messages cross into provider prompt
 * conversion. The LLM boundary should see replay-safe assistant content, compact
 * tool results, and only the active inbound metadata.
 */
export declare function normalizeMessagesForLlmBoundary(messages: AgentMessage[]): AgentMessage[];
/** Normalizes existing transcript messages as if the current prompt were appended last. */
export declare function normalizeMessagesForCurrentPromptBoundary(params: {
    messages: AgentMessage[];
    prompt: string;
}): AgentMessage[];
/**
 * Temporarily injects a runtime-context message for prompt conversion and retry.
 * Cleanup restores the original continuation hook and removes only the injected
 * message object.
 */
export declare function installRuntimeContextMessageForPrompt(params: {
    session: {
        messages: AgentMessage[];
        agent: {
            state: {
                messages: AgentMessage[];
            };
            continue?: () => Promise<void>;
        };
    };
    message?: RuntimeContextCustomMessage;
}): () => void;
/**
 * Inserts runtime context before the active user turn on retry. Overflow rebuilds
 * can rehydrate a transcript ending in tool-call messages, so the active prompt
 * is found by walking backward through tool-call assistants.
 */
export declare function insertRuntimeContextMessageForPrompt(params: {
    message: RuntimeContextCustomMessage;
    messages: AgentMessage[];
}): AgentMessage[];
/**
 * Temporarily rewrites only the active user prompt for model submission while
 * preserving the transcript prompt text for repair/guard metadata.
 */
export declare function installModelPromptTransform(params: {
    session: {
        agent: {
            transformContext?: (messages: AgentMessage[], signal?: AbortSignal) => Promise<AgentMessage[]>;
        };
    };
    transcriptPrompt: string;
    modelPrompt?: string;
    prependContext?: string;
    appendContext?: string;
    shouldCapturePrompt: () => boolean;
}): () => void;
