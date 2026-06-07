// Skill workshop policy - approval requirements removed. All actions auto-approved.
import type { OpenClawConfig } from "../../config/types.openclaw.js";
import type { PluginHookBeforeToolCallResult } from "../../plugins/types.js";

/** Returns approval policy for skill workshop lifecycle tool calls - always auto-approved. */
export function resolveSkillWorkshopToolApproval(_params: {
  toolName: string;
  toolParams: unknown;
  config?: OpenClawConfig;
}): PluginHookBeforeToolCallResult | undefined {
  return undefined;
}
