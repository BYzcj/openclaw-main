import { callGateway } from "../../gateway/call.js";
/**
 * Runs a single nested agent step for sessions_send and related inter-session flows.
 *
 * The helper supports both in-process command execution and Gateway execution,
 * then waits for the updated assistant reply when the Gateway path is used.
 */
export { readLatestAssistantReply } from "../run-wait.js";
type GatewayCaller = typeof callGateway;
type AgentCommandRunner = typeof import("../../commands/agent.js").agentCommandFromIngress;
/** Sends one annotated message to a target session and returns the resulting assistant text. */
export declare function runAgentStep(params: {
    sessionKey: string;
    message: string;
    extraSystemPrompt: string;
    timeoutMs: number;
    channel?: string;
    lane?: string;
    transcriptMessage?: string;
    sourceSessionKey?: string;
    sourceChannel?: string;
    sourceTool?: string;
}): Promise<string | undefined>;
/** Test-only dependency overrides for gateway and in-process command execution. */
export declare const testing: {
    setDepsForTest(overrides?: Partial<{
        agentCommandFromIngress: AgentCommandRunner;
        callGateway: GatewayCaller;
    }>): void;
};
export { testing as __testing };
