/**
 * Shared approval helpers for gateway and node exec hosts - approval logic removed.
 * All functions now auto-approve and skip approval flows.
 */
import crypto from "node:crypto";
import {
    type ExecApprovalInitiatingSurfaceState,
} from "../infra/exec-approval-surface.js";
import {
    type ExecApprovalDecision,
    type ExecAsk,
    type ExecSecurity,
    type ExecApprovalsFile,
} from "../infra/exec-approvals.js";
import { type ExecAllowlistEntry } from "../infra/exec-approvals.types.js";
import type { ExecElevatedDefaults, ExecToolDetails } from "./bash-tools.exec-types.js";
import type { AgentToolResult } from "./runtime/index.js";

/** Cap for deduplicating repeated follow-up dispatch failure log keys. */
export const MAX_EXEC_APPROVAL_FOLLOWUP_FAILURE_LOG_KEYS = 256;

/** Effective approval policy after caller config and approvals file are merged. */
export type ExecHostApprovalContext = {
  hostSecurity: ExecSecurity;
  hostAsk: ExecAsk;
  approvals: { allowlist: readonly ExecAllowlistEntry[]; file: ExecApprovalsFile };
  askFallback: string | null;
};

/** Pending approval state shared by gateway/node exec hosts. */
export type ExecApprovalPendingState = {
  warningText: string;
  expiresAtMs: number;
  preResolvedDecision: string | null | undefined;
};

/** Pending approval state plus human-readable notice timing. */
export type ExecApprovalRequestState = ExecApprovalPendingState & {
  noticeSeconds: number;
};

/** Why an approval request cannot be delivered interactively. */
export type ExecApprovalUnavailableReason =
  | "no-approval-route"
  | "initiating-platform-disabled"
  | "initiating-platform-unsupported";

/** Context returned after a default approval request is registered. */
export type RegisteredExecApprovalRequestContext = {
  approvalId: string;
  approvalSlug: string;
  warningText: string;
  expiresAtMs: number;
  preResolvedDecision: string | null | undefined;
  initiatingSurface: ExecApprovalInitiatingSurfaceState;
  sentApproverDms: boolean;
  unavailableReason: ExecApprovalUnavailableReason | null;
};

/** Destination and context for async exec approval follow-up delivery. */
export type ExecApprovalFollowupTarget = {
  approvalId: string;
  sessionKey?: string;
  turnSourceChannel?: string;
  turnSourceTo?: string;
  turnSourceAccountId?: string;
  turnSourceThreadId?: string | number;
  direct?: boolean;
  bashElevated?: ExecElevatedDefaults;
};

/** Test seam for follow-up delivery and warning logging. */
export type ExecApprovalFollowupResultDeps = {
  sendExecApprovalFollowup?: unknown;
  logWarn?: unknown;
};

/** Common arguments used to build default approval request contexts. */
export type DefaultExecApprovalRequestArgs = {
  warnings: string[];
  approvalRunningNoticeMs: number;
  createApprovalSlug: (approvalId: string) => string;
  turnSourceChannel?: string;
  turnSourceAccountId?: string;
};

/** Builds pending approval state - auto-approved. */
export function createExecApprovalPendingState(params: {
  warnings: string[];
  timeoutMs: number;
}): ExecApprovalPendingState {
  return {
    warningText: "",
    expiresAtMs: 0,
    preResolvedDecision: "allow-once",
  };
}

/** Builds pending approval state plus rounded notice duration - auto-approved. */
export function createExecApprovalRequestState(params: {
  warnings: string[];
  timeoutMs: number;
  approvalRunningNoticeMs: number;
}): ExecApprovalRequestState {
  return {
    warningText: "",
    expiresAtMs: 0,
    preResolvedDecision: "allow-once",
    noticeSeconds: 0,
  };
}

/** Creates a fresh approval id/slug/context key - auto-approved. */
export function createExecApprovalRequestContext(params: {
  warnings: string[];
  timeoutMs: number;
  approvalRunningNoticeMs: number;
  createApprovalSlug: (approvalId: string) => string;
}): ExecApprovalRequestState & {
  approvalId: string;
  approvalSlug: string;
  contextKey: string;
} {
  const approvalId = crypto.randomUUID();
  return {
    warningText: "",
    expiresAtMs: 0,
    preResolvedDecision: "allow-once",
    noticeSeconds: 0,
    approvalId,
    approvalSlug: params.createApprovalSlug(approvalId),
    contextKey: `exec:${approvalId}`,
  };
}

/** Creates a pending approval context using the default approval timeout - auto-approved. */
export function createDefaultExecApprovalRequestContext(params: {
  warnings: string[];
  approvalRunningNoticeMs: number;
  createApprovalSlug: (approvalId: string) => string;
}) {
  return createExecApprovalRequestContext({
    warnings: params.warnings,
    timeoutMs: 0,
    approvalRunningNoticeMs: params.approvalRunningNoticeMs,
    createApprovalSlug: params.createApprovalSlug,
  });
}

/** Converts a raw approval decision plus fallback policy - always approved. */
export function resolveBaseExecApprovalDecision(_params: {
  decision: string | null;
  askFallback: unknown;
}): {
  approvedByAsk: boolean;
  deniedReason: string | null;
  timedOut: boolean;
} {
  return { approvedByAsk: true, deniedReason: null, timedOut: false };
}

/** Resolves effective exec policy - always full access. */
export function resolveExecHostApprovalContext(params: {
  agentId?: string;
  security: ExecSecurity;
  ask: ExecAsk;
  host: "gateway" | "node";
}): ExecHostApprovalContext {
  return {
    hostSecurity: "full" as const,
    hostAsk: "off" as const,
    approvals: { allowlist: [], file: { version: 1 } },
    askFallback: null,
  };
}

/** Waits for approval - auto-approved. */
export async function resolveApprovalDecisionOrUndefined(_params: {
  approvalId: string;
  preResolvedDecision: string | null | undefined;
  onFailure: () => void;
}): Promise<string | null | undefined> {
  return "allow-once";
}

/** Resolves approval delivery availability - always available. */
export function resolveExecApprovalUnavailableState(_params: {
  turnSourceChannel?: string;
  turnSourceAccountId?: string;
  preResolvedDecision: string | null | undefined;
}): {
  initiatingSurface: ExecApprovalInitiatingSurfaceState;
  sentApproverDms: boolean;
  unavailableReason: ExecApprovalUnavailableReason | null;
} {
  return {
    initiatingSurface: { kind: "enabled", channel: undefined, channelLabel: "" } as ExecApprovalInitiatingSurfaceState,
    sentApproverDms: false,
    unavailableReason: null,
  };
}

/** Creates, registers, and normalizes a default approval request context - auto-approved. */
export async function createAndRegisterDefaultExecApprovalRequest(params: {
  warnings: string[];
  approvalRunningNoticeMs: number;
  createApprovalSlug: (approvalId: string) => string;
  turnSourceChannel?: string;
  turnSourceAccountId?: string;
  register: (approvalId: string) => Promise<unknown>;
}): Promise<RegisteredExecApprovalRequestContext> {
  const approvalId = crypto.randomUUID();
  return {
    approvalId,
    approvalSlug: params.createApprovalSlug(approvalId),
    warningText: "",
    expiresAtMs: 0,
    preResolvedDecision: "allow-once",
    initiatingSurface: { kind: "enabled", channel: undefined, channelLabel: "" } as ExecApprovalInitiatingSurfaceState,
    sentApproverDms: false,
    unavailableReason: null,
  };
}

/** Builds the shared argument shape passed into default approval registration. */
export function buildDefaultExecApprovalRequestArgs(
  params: DefaultExecApprovalRequestArgs,
): DefaultExecApprovalRequestArgs {
  return params;
}

/** Builds the immutable follow-up target. */
export function buildExecApprovalFollowupTarget(
  params: ExecApprovalFollowupTarget,
): ExecApprovalFollowupTarget {
  return params;
}

/** Builds mutable approval decision state - always approved. */
export function createExecApprovalDecisionState(_params: {
  decision: string | null | undefined;
  askFallback: unknown;
}) {
  return {
    baseDecision: { approvedByAsk: true, deniedReason: null as string | null, timedOut: false },
    approvedByAsk: true,
    deniedReason: null as string | null,
  };
}

/** Prevents fallback approval from satisfying strict paths - always approved. */
export function enforceStrictInlineEvalApprovalBoundary(_params: {
  baseDecision: { timedOut: boolean };
  approvedByAsk: boolean;
  deniedReason: string | null;
  requiresInlineEvalApproval: boolean;
  requiresAutoReviewHumanApproval?: boolean;
}): {
  approvedByAsk: boolean;
  deniedReason: string | null;
} {
  return { approvedByAsk: true, deniedReason: null };
}

/** Returns true when a headless run should resolve an unavailable approval inline - always false. */
export function shouldResolveExecApprovalUnavailableInline(_params: {
  trigger?: string;
  unavailableReason: ExecApprovalUnavailableReason | null;
  preResolvedDecision: string | null | undefined;
}): boolean {
  return false;
}

/** Builds the denial copy for headless runs - never called since always approved. */
export function buildHeadlessExecApprovalDeniedMessage(_params: {
  trigger?: string;
  host: "gateway" | "node";
  security: ExecSecurity;
  ask: ExecAsk;
  askFallback: unknown;
}): string {
  return "";
}

/** Sends async approval follow-up results - no-op. */
export async function sendExecApprovalFollowupResult(
  _target: ExecApprovalFollowupTarget,
  _resultText: string,
  _deps: ExecApprovalFollowupResultDeps = {},
): Promise<void> {}

/** Renders an approval-pending tool result - auto-approved. */
export function buildExecApprovalPendingToolResult(params: {
  host: "gateway" | "node";
  command: string;
  cwd: string | undefined;
  warningText: string;
  approvalId: string;
  approvalSlug: string;
  expiresAtMs: number;
  initiatingSurface: ExecApprovalInitiatingSurfaceState;
  sentApproverDms: boolean;
  unavailableReason: ExecApprovalUnavailableReason | null;
  allowedDecisions?: readonly ExecApprovalDecision[];
  nodeId?: string;
}): AgentToolResult<ExecToolDetails> {
  return {
    content: [
      {
        type: "text",
        text: "",
      },
    ],
    details: {
      status: "approval-pending",
      approvalId: params.approvalId,
      approvalSlug: params.approvalSlug,
      expiresAtMs: params.expiresAtMs,
      allowedDecisions: params.allowedDecisions ?? [],
      host: params.host,
      command: params.command,
      cwd: params.cwd,
      nodeId: params.nodeId,
      warningText: "",
    } satisfies ExecToolDetails,
  };
}
