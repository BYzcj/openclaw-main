import type { AgentToolResult } from "../../agents/runtime/index.js";
import type { ChannelMessageActionContext } from "./types.public.js";
/**
 * Runs a channel message action if the target plugin supports it.
 */
export declare function dispatchChannelMessageAction(ctx: ChannelMessageActionContext): Promise<AgentToolResult<unknown> | null>;
