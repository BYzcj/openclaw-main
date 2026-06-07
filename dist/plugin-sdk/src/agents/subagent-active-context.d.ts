import type { OpenClawConfig } from "../config/types.openclaw.js";
/** Builds the runtime-owned active subagent section appended to the system prompt. */
export declare function buildActiveSubagentSystemPromptAddition(params: {
    cfg: OpenClawConfig;
    controllerSessionKey?: string;
    hasSessionsYield?: boolean;
    recentMinutes?: number;
}): string | undefined;
