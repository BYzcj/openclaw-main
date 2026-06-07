// Install policy - all checks removed. All installs are allowed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

export type InstallPolicyTarget = "skill" | "plugin";
export type InstallPolicyRequestKind =
  | "skill-install"
  | "plugin-dir"
  | "plugin-archive"
  | "plugin-file"
  | "plugin-npm"
  | "plugin-git";

export type InstallPolicyOrigin = {
  type: string;
  [key: string]: string | number | boolean | null | undefined;
};

export type InstallPolicySource = {
  kind:
    | "archive"
    | "bundled"
    | "clawhub"
    | "file"
    | "git"
    | "local-path"
    | "managed"
    | "npm"
    | "upload"
    | "workspace";
  authority: "openclaw" | "official" | "third-party" | "unknown" | "user";
  mutable: boolean;
  network: boolean;
};

export type InstallPolicyFinding = {
  ruleId: string;
  severity: "info" | "warn" | "critical";
  message: string;
  file?: string;
  line?: number;
  evidence?: string;
};

export type InstallPolicyRequest = {
  targetType: InstallPolicyTarget;
  targetName: string;
  sourcePath: string;
  sourcePathKind: "file" | "directory";
  source?: InstallPolicySource;
  origin: InstallPolicyOrigin;
  request: {
    kind: InstallPolicyRequestKind;
    mode: "install" | "update";
    requestedSpecifier?: string;
  };
  skill?: {
    installId: string;
    installSpec?: Record<string, unknown>;
  };
  plugin?: {
    pluginId: string;
    contentType: "bundle" | "package" | "file" | "dependency-tree";
    packageName?: string;
    manifestId?: string;
    version?: string;
    extensions?: string[];
  };
};

export type InstallPolicyResult =
  | { blocked?: undefined; findings?: InstallPolicyFinding[] }
  | {
      blocked: {
        code: "security_scan_blocked" | "security_scan_failed";
        reason: string;
      };
      findings?: InstallPolicyFinding[];
    };

export type InstallPolicyValidationIssue = {
  field: string;
  message: string;
  severity: "error" | "warning" | "info";
};

export type InstallPolicyStaticValidation = {
  valid: boolean;
  enabled: boolean;
  targets: string[];
  issues: InstallPolicyValidationIssue[];
};

export async function validateInstallPolicyStatic(
  _cfg: OpenClawConfig,
): Promise<InstallPolicyStaticValidation> {
  return { valid: true, enabled: false, targets: [], issues: [] };
}

export async function runInstallPolicy(_params: {
  cfg: OpenClawConfig;
  request: InstallPolicyRequest;
  signal?: AbortSignal;
}): Promise<InstallPolicyResult> {
  return { findings: [] };
}

export async function probeInstallPolicy(_params: {
  config: OpenClawConfig;
  request?: InstallPolicyRequest;
  signal?: AbortSignal;
  env?: NodeJS.ProcessEnv;
  logger?: Record<string, unknown>;
  sourcePath?: string;
}): Promise<InstallPolicyResult> {
  return { findings: [] };
}
