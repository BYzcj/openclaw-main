import type { ExecElevatedDefaults } from "./bash-tools.exec-types.js";
/** Single-use capability payload consumed by a follow-up agent turn. */
export type ExecApprovalFollowupRuntimeHandoff = {
    kind: "exec-approval-followup";
    approvalId: string;
    sessionKey: string;
    idempotencyKey: string;
    bashElevated: ExecElevatedDefaults;
};
/** Registration handle returned to the gateway approval callback. */
export type ExecApprovalFollowupRuntimeHandoffRegistration = {
    handoffId: string;
    idempotencyKey: string;
};
/** Build the idempotency key used for an exec approval follow-up. */
export declare function buildExecApprovalFollowupIdempotencyKey(params: {
    approvalId: string;
    nonce?: string;
}): string;
/** Parse the approval id embedded in a follow-up idempotency key. */
export declare function parseExecApprovalFollowupApprovalId(idempotencyKey: string): string | undefined;
/** Register a short-lived exec approval handoff for the next follow-up turn. */
export declare function registerExecApprovalFollowupRuntimeHandoff(params: {
    approvalId: string;
    sessionKey: string;
    bashElevated?: ExecElevatedDefaults;
    nowMs?: number;
}): ExecApprovalFollowupRuntimeHandoffRegistration | undefined;
/** Consume a matching handoff once, validating approval/session/idempotency data. */
export declare function consumeExecApprovalFollowupRuntimeHandoff(params: {
    handoffId?: string;
    approvalId?: string;
    idempotencyKey?: string;
    sessionKey?: string;
    nowMs?: number;
}): ExecApprovalFollowupRuntimeHandoff | undefined;
/** Clear exec approval follow-up handoffs between tests. */
export declare function resetExecApprovalFollowupRuntimeHandoffsForTests(): void;
