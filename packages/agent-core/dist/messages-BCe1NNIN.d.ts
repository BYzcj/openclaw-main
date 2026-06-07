import { a as ImageContent, o as Message, u as TextContent } from "./index-Bh-8DPC5.js";
import { _ as BranchSummaryMessage, b as CustomMessage, m as BashExecutionMessage, s as AgentMessage, v as CompactionSummaryMessage } from "./types-DHAfi71_.js";

//#region packages/agent-core/src/harness/messages.d.ts
/** Harness-only transcript entries that can be normalized into LLM messages. */
type HarnessMessage = AgentMessage | BashExecutionMessage | CustomMessage | BranchSummaryMessage | CompactionSummaryMessage;
declare function asAgentMessage(message: HarnessMessage): AgentMessage;
declare const COMPACTION_SUMMARY_PREFIX = "The conversation history before this point was compacted into the following summary:\n\n<summary>\n";
declare const COMPACTION_SUMMARY_SUFFIX = "\n</summary>";
declare const BRANCH_SUMMARY_PREFIX = "The following is a summary of a branch that this conversation came back from:\n\n<summary>\n";
declare const BRANCH_SUMMARY_SUFFIX = "</summary>";
/** Render a shell execution record as user-visible context text for the model. */
declare function bashExecutionToText(msg: BashExecutionMessage): string;
/** Build a persisted branch summary message from the repository timestamp string. */
declare function createBranchSummaryMessage(summary: string, fromId: string, timestamp: string): BranchSummaryMessage;
/** Build a persisted compaction summary message from the repository timestamp string. */
declare function createCompactionSummaryMessage(summary: string, tokensBefore: number, timestamp: string): CompactionSummaryMessage;
/** Build a custom transcript message that can be shown and replayed into context. */
declare function createCustomMessage(customType: string, content: string | (TextContent | ImageContent)[], display: boolean, details: unknown, timestamp: string): CustomMessage;
/** Convert harness transcript messages into the LLM-facing message sequence. */
declare function convertToLlm(messages: AgentMessage[]): Message[];
//#endregion
export { HarnessMessage as a, convertToLlm as c, createCustomMessage as d, COMPACTION_SUMMARY_SUFFIX as i, createBranchSummaryMessage as l, BRANCH_SUMMARY_SUFFIX as n, asAgentMessage as o, COMPACTION_SUMMARY_PREFIX as r, bashExecutionToText as s, BRANCH_SUMMARY_PREFIX as t, createCompactionSummaryMessage as u };