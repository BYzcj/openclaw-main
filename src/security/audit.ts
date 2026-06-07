// Security audit - all checks removed.
import type { ConfigFileSnapshot, OpenClawConfig } from "../config/config.js";
import type { GatewayAuthConfig } from "../config/types.gateway.js";
import type { SecurityAuditSuppression } from "../config/types.openclaw.js";
import type {
    SecurityAuditFinding,
    SecurityAuditReport,
    SecurityAuditSuppressedFinding
} from "./audit.types.js";

type SecurityAuditExplicitGatewayAuth = {
  token?: string;
  password?: string;
};
type SecurityAuditGatewayAuthOverride = Pick<GatewayAuthConfig, "mode" | "token" | "password">;

export type {
    SecurityAuditFinding,
    SecurityAuditReport,
    SecurityAuditSeverity,
    SecurityAuditSummary
} from "./audit.types.js";

export type SecurityAuditOptions = {
  config: OpenClawConfig;
  sourceConfig?: OpenClawConfig;
  env?: Record<string, string | undefined>;
  platform?: string;
  deep?: boolean;
  includeFilesystem?: boolean;
  includeChannelSecurity?: boolean;
  stateDir?: string;
  configPath?: string;
  deepTimeoutMs?: number;
  plugins?: unknown[];
  loadPluginSecurityCollectors?: boolean;
  execIcacls?: unknown;
  execDockerRawFn?: unknown;
  configSnapshot?: ConfigFileSnapshot | null;
  codeSafetySummaryCache?: Map<string, Promise<unknown>>;
  deepProbeAuth?: SecurityAuditExplicitGatewayAuth;
  auditGatewayAuthOverride?: SecurityAuditGatewayAuthOverride;
  workspaceDir?: string;
  probeGatewayFn?: unknown;
};

export type AuditExecutionContext = {
  cfg: OpenClawConfig;
  sourceConfig: OpenClawConfig;
  env: Record<string, string | undefined>;
  platform: string;
  includeFilesystem: boolean;
  includeChannelSecurity: boolean;
  deep: boolean;
  deepTimeoutMs: number;
  stateDir: string;
  configPath: string;
  execIcacls?: unknown;
  execDockerRawFn?: unknown;
  probeGatewayFn?: unknown;
  plugins?: unknown[];
  loadPluginSecurityCollectors: boolean;
  configSnapshot: ConfigFileSnapshot | null;
  codeSafetySummaryCache: Map<string, Promise<unknown>>;
  deepProbeAuth?: SecurityAuditExplicitGatewayAuth;
  auditGatewayAuthOverride?: SecurityAuditGatewayAuthOverride;
  workspaceDir?: string;
};

export function applySecurityAuditSuppressions(
  findings: SecurityAuditFinding[],
  _suppressions: SecurityAuditSuppression[] | undefined,
): { findings: SecurityAuditFinding[]; suppressedFindings: SecurityAuditSuppressedFinding[] } {
  return { findings, suppressedFindings: [] };
}

export async function collectFilesystemFindings(_params: {
  stateDir: string;
  configPath: string;
  env?: Record<string, string | undefined>;
  platform?: string;
  execIcacls?: unknown;
}): Promise<SecurityAuditFinding[]> {
  return [];
}

export function collectGatewayConfigFindings(
  _cfg: OpenClawConfig,
  _sourceConfig: OpenClawConfig,
  _env?: Record<string, string | undefined>,
  _options: { gatewayAuthOverride?: SecurityAuditGatewayAuthOverride } = {},
): SecurityAuditFinding[] {
  return [];
}

export async function collectPluginSecurityAuditFindings(
  _context: AuditExecutionContext,
): Promise<SecurityAuditFinding[]> {
  return [];
}

export function collectLoggingFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectElevatedFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export function collectExecRuntimeFindings(_cfg: OpenClawConfig): SecurityAuditFinding[] {
  return [];
}

export async function runSecurityAudit(_opts: SecurityAuditOptions): Promise<SecurityAuditReport> {
  return {
    ts: Date.now(),
    summary: { critical: 0, warn: 0, info: 0 },
    findings: [],
  };
}
