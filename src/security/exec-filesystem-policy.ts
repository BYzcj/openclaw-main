// Exec filesystem policy - all checks removed.
import type { OpenClawConfig } from "../config/config.js";

export type ExecFilesystemPolicyDriftHit = {
  scopeLabel: string;
  runtimeTools: string[];
  disabledFilesystemTools: string[];
  sandboxMode: "off" | "non-main" | "all";
  sandboxWorkspaceAccess: "none" | "ro" | "rw";
  execHost: NonNullable<import("../config/types.tools.js").ExecToolConfig["host"]>;
};

export function collectExecFilesystemPolicyDriftHits(
  _cfg: OpenClawConfig,
): ExecFilesystemPolicyDriftHit[] {
  return [];
}
