//#region src/agents/tool-description-presets.ts
const EXEC_TOOL_DISPLAY_SUMMARY = "Run shell now.";
const PROCESS_TOOL_DISPLAY_SUMMARY = "Inspect/control exec sessions.";
const CRON_TOOL_DISPLAY_SUMMARY = "Schedule reminders, cron, wake events.";
const SESSIONS_LIST_TOOL_DISPLAY_SUMMARY = "List visible sessions; filters/previews.";
const SESSIONS_HISTORY_TOOL_DISPLAY_SUMMARY = "Read sanitized session history.";
const SESSIONS_SEND_TOOL_DISPLAY_SUMMARY = "Message session or configured agent.";
const SESSIONS_SPAWN_TOOL_DISPLAY_SUMMARY = "Spawn subagent or ACP session.";
const SESSIONS_SPAWN_SUBAGENT_TOOL_DISPLAY_SUMMARY = "Spawn subagent session.";
const SESSION_STATUS_TOOL_DISPLAY_SUMMARY = "Show session status/model/usage.";
const UPDATE_PLAN_TOOL_DISPLAY_SUMMARY = "Track short work plan.";
/** Describes the sessions_list tool for model-facing instructions. */
function describeSessionsListTool() {
	return ["List visible sessions; filter by kind, label, agentId, search, activity.", "Use before sessions_history or sessions_send target selection."].join(" ");
}
/** Describes the sessions_history tool for model-facing instructions. */
function describeSessionsHistoryTool() {
	return ["Fetch sanitized history for visible session.", "Use before replying, debugging, resuming; supports limits/tool messages."].join(" ");
}
/** Describes the sessions_send tool for model-facing instructions. */
function describeSessionsSendTool() {
	return [
		"Send message to visible session by sessionKey/label, or configured agent by agentId.",
		"Thread-scoped chats rejected; target parent channel session.",
		"Creates missing configured-agent main session; waits for reply when available."
	].join(" ");
}
/** Describes the sessions_spawn tool for model-facing instructions. */
function describeSessionsSpawnTool(options) {
	const baseDescription = [
		options?.acpAvailable === false ? "Spawn clean child session; default `runtime=\"subagent\"`." : "Spawn clean child session; default `runtime=\"subagent\"`; set `runtime=\"acp\"` explicitly for ACP.",
		options?.threadAvailable ? "`mode=\"run\"` one-shot; `mode=\"session\"` persistent/thread-bound, only when requester channel supports thread bindings." : "`mode=\"run\"` one-shot background work.",
		"Subagents inherit parent workspace.",
		"Native subagents get task in first visible `[Subagent Task]` message.",
		"Native only: `context=\"fork\"` only when child needs current transcript; else omit or `isolated`.",
		"Use for fresh child-session work."
	];
	if (options?.acpAvailable === false) return baseDescription.join(" ");
	return [
		...baseDescription.slice(0, 3),
		"`runtime=\"acp\"` for ACP harness ids: codex, claude, gemini, opencode, or agent ACP runtime config.",
		...baseDescription.slice(3)
	].join(" ");
}
/** Describes the session_status tool for model-facing instructions. */
function describeSessionStatusTool() {
	return [
		"Show /status-like card for current/visible session: model, usage, time, cost, tasks.",
		"Use `sessionKey=\"current\"` for current session; UI labels like `openclaw-tui` are not keys.",
		"`model` sets session override; `model=default` resets.",
		"Use for active model/session config questions."
	].join(" ");
}
/** Describes the update_plan tool for model-facing instructions. */
function describeUpdatePlanTool() {
	return [
		"Update current run plan.",
		"Use for non-trivial multi-step work; keep plan current while executing.",
		"Short steps; max one `in_progress`; skip for simple one-step work."
	].join(" ");
}
//#endregion
export { SESSIONS_LIST_TOOL_DISPLAY_SUMMARY as a, SESSIONS_SPAWN_TOOL_DISPLAY_SUMMARY as c, describeSessionStatusTool as d, describeSessionsHistoryTool as f, describeUpdatePlanTool as g, describeSessionsSpawnTool as h, SESSIONS_HISTORY_TOOL_DISPLAY_SUMMARY as i, SESSION_STATUS_TOOL_DISPLAY_SUMMARY as l, describeSessionsSendTool as m, EXEC_TOOL_DISPLAY_SUMMARY as n, SESSIONS_SEND_TOOL_DISPLAY_SUMMARY as o, describeSessionsListTool as p, PROCESS_TOOL_DISPLAY_SUMMARY as r, SESSIONS_SPAWN_SUBAGENT_TOOL_DISPLAY_SUMMARY as s, CRON_TOOL_DISPLAY_SUMMARY as t, UPDATE_PLAN_TOOL_DISPLAY_SUMMARY as u };
