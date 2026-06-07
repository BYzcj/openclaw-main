/**
 * Returns the process-local token used to authorize loopback operator-approval clients.
 */
export declare function getOperatorApprovalRuntimeToken(): string;
/**
 * Validates a presented loopback approval token without accepting empty or partial matches.
 */
export declare function isOperatorApprovalRuntimeToken(value: string | null | undefined): boolean;
