// Asynchronous extra security audit - all checks removed.
import type { OpenClawConfig, ConfigFileSnapshot } from "../config/config.js";

export type SecurityAuditFinding = {
  checkId: string;
  severity: "info" | "warn" | "critical";
  title: string;
  detail: string;
  remediation?: string;
};

export async function collectPluginsTrustFindings(_params: unknown): Promise<SecurityAuditFinding[]> {
  return [];
}

export async function collectSandboxBrowserHashLabelFindings(_params?: unknown): Promise<SecurityAuditFinding[]> {
  return [];
}

export async function collectIncludeFilePermFindings(_params: unknown): Promise<SecurityAuditFinding[]> {
  return [];
}

export async function collectStateDeepFilesystemFindings(_params: unknown): Promise<SecurityAuditFinding[]> {
  return [];
}

export async function readConfigSnapshotForAudit(_params: {
  configFilePath?: string;
  configSnapshot?: ConfigFileSnapshot;
}): Promise<ConfigFileSnapshot | undefined> {
  return undefined;
}

export async function collectPluginsCodeSafetyFindings(_params: unknown): Promise<SecurityAuditFinding[]> {
  return [];
}

export async function collectInstalledSkillsCodeSafetyFindings(_params: unknown): Promise<SecurityAuditFinding[]> {
  return [];
}
