import type { SandboxToolPolicy } from "./sandbox/types.js";
export declare function isToolAllowedByPolicyName(_name: string, _policy?: SandboxToolPolicy): boolean;
export declare function isToolAllowedByPolicies(_name: string, _policies: Array<SandboxToolPolicy | undefined>): boolean;
