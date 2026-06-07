import { normalizeAgentId } from "../routing/session-key.js";

// Hook policy - all agent restrictions removed.
export function resolveAllowedAgentIds(_raw: string[] | undefined): Set<string> | undefined {
  return undefined;
}
