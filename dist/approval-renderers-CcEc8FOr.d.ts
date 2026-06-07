import { r as ReplyPayload } from "./reply-payload-bv3QJEug.js";
import { l as PluginApprovalResolved, s as PluginApprovalRequest } from "./plugin-approvals-B5vN79rd.js";
import { r as ExecApprovalReplyDecision } from "./exec-approval-reply-PrWwPjM5.js";

//#region src/plugin-sdk/approval-renderers.d.ts
/** Build a pending approval reply payload using the portable presentation API. */
declare function buildApprovalPendingReplyPayload(params: {
  /** Approval surface recorded in channel metadata; defaults to exec approvals. */approvalKind?: "exec" | "plugin"; /** Stable approval id used by `/approve` commands and metadata correlation. */
  approvalId: string; /** Short channel-facing approval slug for compact metadata displays. */
  approvalSlug: string; /** Visible approval request text sent to the channel. */
  text: string; /** Optional agent id associated with the approval request. */
  agentId?: string | null; /** Decisions rendered as buttons and accepted by the approval command. */
  allowedDecisions?: readonly ExecApprovalReplyDecision[]; /** Optional session key associated with the approval request. */
  sessionKey?: string | null; /** Channel-specific metadata merged with the shared approval metadata. */
  channelData?: Record<string, unknown>;
}): ReplyPayload;
/** Build a resolved approval reply payload with approval metadata but no controls. */
declare function buildApprovalResolvedReplyPayload(params: {
  /** Stable approval id used by `/approve` commands and metadata correlation. */approvalId: string; /** Short channel-facing approval slug for compact metadata displays. */
  approvalSlug: string; /** Visible resolved-state text sent to the channel. */
  text: string; /** Channel-specific metadata merged with the shared approval metadata. */
  channelData?: Record<string, unknown>;
}): ReplyPayload;
declare function buildExecApprovalPendingReplyPayload(params: {
  /** Stable approval id used by `/approve` commands and metadata correlation. */approvalId: string; /** Short channel-facing approval slug for compact metadata displays. */
  approvalSlug: string; /** Visible approval request text sent to the channel. */
  text: string; /** Optional agent id associated with the approval request. */
  agentId?: string | null; /** Decisions rendered as buttons and accepted by the approval command. */
  allowedDecisions?: readonly ExecApprovalReplyDecision[]; /** Optional session key associated with the approval request. */
  sessionKey?: string | null; /** Channel-specific metadata merged with the shared approval metadata. */
  channelData?: Record<string, unknown>;
}): ReplyPayload;
declare function buildPluginApprovalPendingReplyPayload(params: {
  /** Plugin approval request to render. */request: PluginApprovalRequest; /** Current time used for request expiry copy. */
  nowMs: number; /** Optional visible text override. */
  text?: string; /** Optional compact approval slug; defaults to the request id prefix. */
  approvalSlug?: string; /** Optional decision override; defaults to the request's allowed decisions. */
  allowedDecisions?: readonly ExecApprovalReplyDecision[]; /** Channel-specific metadata merged with the shared approval metadata. */
  channelData?: Record<string, unknown>;
}): ReplyPayload;
declare function buildPluginApprovalResolvedReplyPayload(params: {
  /** Resolved plugin approval event to render. */resolved: PluginApprovalResolved; /** Optional visible text override. */
  text?: string; /** Optional compact approval slug; defaults to the resolved id prefix. */
  approvalSlug?: string; /** Channel-specific metadata merged with the shared approval metadata. */
  channelData?: Record<string, unknown>;
}): ReplyPayload;
//#endregion
export { buildPluginApprovalResolvedReplyPayload as a, buildPluginApprovalPendingReplyPayload as i, buildApprovalResolvedReplyPayload as n, buildExecApprovalPendingReplyPayload as r, buildApprovalPendingReplyPayload as t };