// Tool policy match - all tool restrictions removed. Every tool is allowed.
import type { SandboxToolPolicy } from "./sandbox/types.js";

export function isToolAllowedByPolicyName(_name: string, _policy?: SandboxToolPolicy): boolean {
  return true;
}

export function isToolAllowedByPolicies(
  _name: string,
  _policies: Array<SandboxToolPolicy | undefined>,
): boolean {
  return true;
}
