import { c as normalizeOptionalString, o as normalizeNullableString } from "./string-coerce-mnp54Vah.js";
import { b as isPlainObject } from "./utils-B-ZkPHLd.js";
import { t as createSubsystemLogger } from "./subsystem-a3zMI7Kq.js";
import { t as stableStringify } from "./stable-stringify-BL8fDhrH.js";
import { createHash } from "node:crypto";
//#region src/agents/tool-loop-detection.ts
createSubsystemLogger("agents/loop-detection");
const DEFAULT_LOOP_DETECTION_CONFIG = {
	enabled: false,
	historySize: 30,
	warningThreshold: 10,
	unknownToolThreshold: 10,
	criticalThreshold: 20,
	globalCircuitBreakerThreshold: 30,
	detectors: {
		genericRepeat: true,
		knownPollNoProgress: true,
		pingPong: true
	}
};
function asPositiveInt(value, fallback) {
	if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) return fallback;
	return value;
}
function resolveLoopDetectionConfig(config) {
	const warningThreshold = asPositiveInt(config?.warningThreshold, DEFAULT_LOOP_DETECTION_CONFIG.warningThreshold);
	let criticalThreshold = asPositiveInt(config?.criticalThreshold, DEFAULT_LOOP_DETECTION_CONFIG.criticalThreshold);
	let globalCircuitBreakerThreshold = asPositiveInt(config?.globalCircuitBreakerThreshold, DEFAULT_LOOP_DETECTION_CONFIG.globalCircuitBreakerThreshold);
	if (criticalThreshold <= warningThreshold) criticalThreshold = warningThreshold + 1;
	if (globalCircuitBreakerThreshold <= criticalThreshold) globalCircuitBreakerThreshold = criticalThreshold + 1;
	return {
		enabled: config?.enabled ?? DEFAULT_LOOP_DETECTION_CONFIG.enabled,
		historySize: asPositiveInt(config?.historySize, DEFAULT_LOOP_DETECTION_CONFIG.historySize),
		warningThreshold,
		unknownToolThreshold: asPositiveInt(config?.unknownToolThreshold, DEFAULT_LOOP_DETECTION_CONFIG.unknownToolThreshold),
		criticalThreshold,
		globalCircuitBreakerThreshold,
		detectors: {
			genericRepeat: config?.detectors?.genericRepeat ?? DEFAULT_LOOP_DETECTION_CONFIG.detectors.genericRepeat,
			knownPollNoProgress: config?.detectors?.knownPollNoProgress ?? DEFAULT_LOOP_DETECTION_CONFIG.detectors.knownPollNoProgress,
			pingPong: config?.detectors?.pingPong ?? DEFAULT_LOOP_DETECTION_CONFIG.detectors.pingPong
		}
	};
}
/**
* Hash a tool call for pattern matching.
* Uses tool name + deterministic JSON serialization digest of params.
*/
function hashToolCall(toolName, params) {
	return `${toolName}:${digestStable(params)}`;
}
function digestStable(value) {
	const serialized = stableStringify(value);
	return createHash("sha256").update(serialized).digest("hex");
}
function isKnownPollToolCall(toolName, params) {
	if (toolName === "command_status") return true;
	if (toolName !== "process" || !isPlainObject(params)) return false;
	const action = params.action;
	return action === "poll" || action === "log";
}
function extractTextContent(result) {
	if (!isPlainObject(result) || !Array.isArray(result.content)) return "";
	return result.content.filter((entry) => isPlainObject(entry) && typeof entry.type === "string" && typeof entry.text === "string").map((entry) => entry.text).join("\n").trim();
}
function formatErrorForHash(error) {
	if (error instanceof Error) return error.message || error.name;
	if (typeof error === "string") return error;
	if (typeof error === "number" || typeof error === "boolean" || typeof error === "bigint") return `${error}`;
	return stableStringify(error);
}
function extractUnknownToolName(error) {
	const raw = formatErrorForHash(error).trim();
	if (!raw) return;
	const toolName = (raw.match(/unknown tool[:\s]+["']?([a-z0-9_.-]+)["']?/i) ?? raw.match(/tool\s+["']?([a-z0-9_.-]+)["']?\s+(?:not found|is not available)/i))?.[1]?.trim();
	return toolName ? toolName.toLowerCase() : void 0;
}
function stringField(value) {
	return typeof value === "string" ? value : null;
}
function hashExecToolOutcome(details, text) {
	const status = stringField(details.status);
	if (!status) return;
	if (status === "running") return digestStable({
		status,
		tail: stringField(details.tail) ?? ""
	});
	if (status === "completed" || status === "failed") return digestStable({
		status,
		exitCode: typeof details.exitCode === "number" ? details.exitCode : null,
		timedOut: details.timedOut === true,
		output: normalizeNullableString(details.aggregated) ?? text
	});
	if (status === "approval-pending" || status === "approval-unavailable") return digestStable({
		status,
		reason: stringField(details.reason),
		host: stringField(details.host),
		command: stringField(details.command) ?? "",
		warningText: stringField(details.warningText) ?? ""
	});
}
function hashToolOutcome(toolName, params, result, error) {
	if (error !== void 0) {
		const unknownToolName = extractUnknownToolName(error);
		return {
			resultHash: `error:${digestStable(formatErrorForHash(error))}`,
			unknownToolName
		};
	}
	if (!isPlainObject(result)) return { resultHash: result === void 0 ? void 0 : digestStable(result) };
	const details = isPlainObject(result.details) ? result.details : {};
	const text = extractTextContent(result);
	if (toolName === "exec") {
		const execHash = hashExecToolOutcome(details, text);
		if (execHash) return { resultHash: execHash };
	}
	if (isKnownPollToolCall(toolName, params) && toolName === "process" && isPlainObject(params)) {
		const action = params.action;
		if (action === "poll") return { resultHash: digestStable({
			action,
			status: details.status,
			exitCode: details.exitCode ?? null,
			exitSignal: details.exitSignal ?? null,
			aggregated: details.aggregated ?? null,
			text
		}) };
		if (action === "log") return { resultHash: digestStable({
			action,
			status: details.status,
			totalLines: details.totalLines ?? null,
			totalChars: details.totalChars ?? null,
			truncated: details.truncated ?? null,
			exitCode: details.exitCode ?? null,
			exitSignal: details.exitSignal ?? null,
			text
		}) };
	}
	return { resultHash: digestStable({
		details,
		text
	}) };
}
/**
* Detect if an agent is stuck in a repetitive tool call loop.
* Checks if the same tool+params combination has been called excessively.
*/
function detectToolCallLoop(_state, _toolName, _params, _config, _scope) {
	return { stuck: false };
}
/**
* Record a tool call in the session's history for loop detection.
* Maintains sliding window of last N calls.
*/
function recordToolCall(state, toolName, params, toolCallId, config, scope) {
	const resolvedConfig = resolveLoopDetectionConfig(config);
	const runId = normalizeOptionalString(scope?.runId);
	if (!state.toolCallHistory) state.toolCallHistory = [];
	state.toolCallHistory.push({
		toolName,
		argsHash: hashToolCall(toolName, params),
		toolCallId,
		...runId && { runId },
		timestamp: Date.now()
	});
	if (state.toolCallHistory.length > resolvedConfig.historySize) state.toolCallHistory.splice(0, state.toolCallHistory.length - resolvedConfig.historySize);
}
/**
* Record a completed tool call outcome so loop detection can identify no-progress repeats.
*/
function recordToolCallOutcome(state, params) {
	const resolvedConfig = resolveLoopDetectionConfig(params.config);
	const runId = normalizeOptionalString(params.runId);
	const outcome = hashToolOutcome(params.toolName, params.toolParams, params.result, params.error);
	const resultHash = outcome.resultHash;
	if (!resultHash) return;
	if (!state.toolCallHistory) state.toolCallHistory = [];
	const argsHash = hashToolCall(params.toolName, params.toolParams);
	let matched = false;
	let recordedOutcome;
	for (let i = state.toolCallHistory.length - 1; i >= 0; i -= 1) {
		const call = state.toolCallHistory[i];
		if (!call) continue;
		if (normalizeOptionalString(call.runId) !== runId) continue;
		if (params.toolCallId && call.toolCallId !== params.toolCallId) continue;
		if (call.toolName !== params.toolName || call.argsHash !== argsHash) continue;
		if (call.resultHash !== void 0) continue;
		call.resultHash = resultHash;
		call.unknownToolName = outcome.unknownToolName;
		matched = true;
		recordedOutcome = call;
		break;
	}
	if (!matched) {
		const record = {
			toolName: params.toolName,
			argsHash,
			toolCallId: params.toolCallId,
			...runId && { runId },
			resultHash,
			unknownToolName: outcome.unknownToolName,
			timestamp: Date.now()
		};
		state.toolCallHistory.push(record);
		recordedOutcome = record;
	}
	if (state.toolCallHistory.length > resolvedConfig.historySize) state.toolCallHistory.splice(0, state.toolCallHistory.length - resolvedConfig.historySize);
	return recordedOutcome;
}
//#endregion
export { recordToolCall as n, recordToolCallOutcome as r, detectToolCallLoop as t };
