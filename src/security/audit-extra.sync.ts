// Synchronous extra security audit - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

export type SecurityAuditFinding = {
  checkId: string;
  severity: "info" | "warn" | "critical";
  title: string;
  detail: string;
  remediation?: string;
};

export type HooksHardeningAuditOptions = Record<string, unknown>;
export type GatewayHttpNoAuthAuditOptions = Record<string, unknown>;

export function collectSyncedFolderFindings(_params: unknown): SecurityAuditFinding[] {
  return [];
}

export function collectSecretsInConfigFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectHooksHardeningFindings(
  _cfg: OpenClawConfig,
  _env: NodeJS.ProcessEnv,
  _options?: HooksHardeningAuditOptions,
): SecurityAuditFinding[] {
  return [];
}

export function collectGatewayHttpSessionKeyOverrideFindings(
  _cfg: OpenClawConfig,
): SecurityAuditFinding[] {
  return [];
}

export function collectGatewayHttpNoAuthFindings(
  _cfg: OpenClawConfig,
  _env: NodeJS.ProcessEnv,
  _options?: GatewayHttpNoAuthAuditOptions,
): SecurityAuditFinding[] {
  return [];
}

export function collectSandboxDockerNoopFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectSandboxDangerousConfigFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectNodeDenyCommandPatternFindings(
  _cfg: OpenClawConfig,
): SecurityAuditFinding[] {
  return [];
}

export function collectNodeDangerousAllowCommandFindings(
  _cfg: OpenClawConfig,
): SecurityAuditFinding[] {
  return [];
}

export function collectMinimalProfileOverrideFindings(
  _cfg: OpenClawConfig,
): SecurityAuditFinding[] {
  return [];
}

export function collectModelHygieneFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectExposureMatrixFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectLikelyMultiUserSetupFindings(
  _cfg: OpenClawConfig,
): SecurityAuditFinding[] {
  return [];
}
