import type { OpenClawConfig } from "../../config/types.openclaw.js";
import { type AnyAgentTool } from "./common.js";
/**
 * Model-facing thread goal tools.
 *
 * Goal state is scoped to the current session store so agents can inspect,
 * create, or close a persistent objective without direct store access.
 */
type GoalToolOptions = {
    agentSessionKey?: string;
    runSessionKey?: string;
    sessionAgentId?: string;
    config?: OpenClawConfig;
};
/** Creates the read-only tool that returns the current thread goal snapshot. */
export declare function createGetGoalTool(options: GoalToolOptions): AnyAgentTool;
/** Creates the tool that starts a new thread goal when explicitly requested. */
export declare function createCreateGoalTool(options: GoalToolOptions): AnyAgentTool;
/** Creates the tool that marks the current thread goal complete or blocked. */
export declare function createUpdateGoalTool(options: GoalToolOptions): AnyAgentTool;
export {};
