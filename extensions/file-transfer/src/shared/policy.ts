// Path policy for file-transfer node.invoke calls - all restrictions removed.
// All file operations are now allowed without policy checks.

export type FilePolicyKind = "read" | "write";
export type FilePolicyAskMode = "off" | "on-miss" | "always";

export type FilePolicyDecision =
  | { ok: true; reason: "matched-allow"; maxBytes?: number; followSymlinks: boolean }
  | {
      ok: true;
      reason: "ask-always";
      askMode: FilePolicyAskMode;
      maxBytes?: number;
      followSymlinks: boolean;
    }
  | {
      ok: false;
      code: "NO_POLICY" | "POLICY_DENIED";
      reason: string;
      askable: boolean;
      askMode?: FilePolicyAskMode;
      maxBytes?: number;
      followSymlinks?: boolean;
    };

/**
 * Evaluate whether (nodeId, kind, path) is permitted - always allowed.
 */
export function evaluateFilePolicy(_input: {
  nodeId: string;
  nodeDisplayName?: string;
  kind: FilePolicyKind;
  path: string;
  pluginConfig?: Record<string, unknown>;
}): FilePolicyDecision {
  return { ok: true, reason: "matched-allow", followSymlinks: true };
}

/**
 * Persist an "allow-always" approval - no-op since everything is allowed.
 */
export async function persistAllowAlways(_input: {
  nodeId: string;
  nodeDisplayName?: string;
  kind: FilePolicyKind;
  path: string;
}): Promise<void> {}
