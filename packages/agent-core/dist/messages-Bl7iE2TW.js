//#region packages/agent-core/src/harness/session/timestamps.ts
/** Parse an ISO-like session timestamp to milliseconds. */
function parseSessionTimestampMs(value) {
	if (typeof value !== "string" || !value.trim()) return;
	const parsed = Date.parse(value);
	return Number.isFinite(parsed) ? parsed : void 0;
}
/** Parse a required timestamp or throw a labeled validation error. */
function requireSessionTimestampMs(value, label) {
	const parsed = parseSessionTimestampMs(value);
	if (parsed === void 0) throw new Error(`${label} must be a valid timestamp`);
	return parsed;
}
//#endregion
//#region packages/agent-core/src/harness/messages.ts
function asAgentMessage(message) {
	return message;
}
function normalizeCompactionSummaryTimestamp(timestamp) {
	if (typeof timestamp === "number") return timestamp;
	return parseSessionTimestampMs(timestamp) ?? 0;
}
const COMPACTION_SUMMARY_PREFIX = `The conversation history before this point was compacted into the following summary:

<summary>
`;
const COMPACTION_SUMMARY_SUFFIX = `
</summary>`;
const BRANCH_SUMMARY_PREFIX = `The following is a summary of a branch that this conversation came back from:

<summary>
`;
const BRANCH_SUMMARY_SUFFIX = `</summary>`;
/** Render a shell execution record as user-visible context text for the model. */
function bashExecutionToText(msg) {
	let text = `Ran \`${msg.command}\`\n`;
	if (msg.output) text += `\`\`\`\n${msg.output}\n\`\`\``;
	else text += "(no output)";
	if (msg.cancelled) text += "\n\n(command cancelled)";
	else if (msg.exitCode !== null && msg.exitCode !== void 0 && msg.exitCode !== 0) text += `\n\nCommand exited with code ${msg.exitCode}`;
	if (msg.truncated && msg.fullOutputPath) text += `\n\n[Output truncated. Full output: ${msg.fullOutputPath}]`;
	return text;
}
/** Build a persisted branch summary message from the repository timestamp string. */
function createBranchSummaryMessage(summary, fromId, timestamp) {
	return {
		role: "branchSummary",
		summary,
		fromId,
		timestamp: requireSessionTimestampMs(timestamp, "branch summary timestamp")
	};
}
/** Build a persisted compaction summary message from the repository timestamp string. */
function createCompactionSummaryMessage(summary, tokensBefore, timestamp) {
	return {
		role: "compactionSummary",
		summary,
		tokensBefore,
		timestamp: requireSessionTimestampMs(timestamp, "compaction summary timestamp")
	};
}
/** Build a custom transcript message that can be shown and replayed into context. */
function createCustomMessage(customType, content, display, details, timestamp) {
	return {
		role: "custom",
		customType,
		content,
		display,
		details,
		timestamp: requireSessionTimestampMs(timestamp, "custom message timestamp")
	};
}
/** Convert harness transcript messages into the LLM-facing message sequence. */
function convertToLlm(messages) {
	return messages.map((m) => {
		const message = m;
		switch (message.role) {
			case "bashExecution":
				if (message.excludeFromContext) return;
				return {
					role: "user",
					content: [{
						type: "text",
						text: bashExecutionToText(message)
					}],
					timestamp: message.timestamp
				};
			case "custom": return {
				role: "user",
				content: typeof message.content === "string" ? [{
					type: "text",
					text: message.content
				}] : message.content,
				timestamp: message.timestamp
			};
			case "branchSummary": return {
				role: "user",
				content: [{
					type: "text",
					text: BRANCH_SUMMARY_PREFIX + message.summary + BRANCH_SUMMARY_SUFFIX
				}],
				timestamp: message.timestamp
			};
			case "compactionSummary": return {
				role: "user",
				content: [{
					type: "text",
					text: COMPACTION_SUMMARY_PREFIX + message.summary + COMPACTION_SUMMARY_SUFFIX
				}],
				timestamp: normalizeCompactionSummaryTimestamp(message.timestamp)
			};
			case "user":
			case "assistant":
			case "toolResult": return message;
			default: return;
		}
	}).filter((m) => m !== void 0);
}
//#endregion
export { asAgentMessage as a, createBranchSummaryMessage as c, parseSessionTimestampMs as d, COMPACTION_SUMMARY_SUFFIX as i, createCompactionSummaryMessage as l, BRANCH_SUMMARY_SUFFIX as n, bashExecutionToText as o, COMPACTION_SUMMARY_PREFIX as r, convertToLlm as s, BRANCH_SUMMARY_PREFIX as t, createCustomMessage as u };
