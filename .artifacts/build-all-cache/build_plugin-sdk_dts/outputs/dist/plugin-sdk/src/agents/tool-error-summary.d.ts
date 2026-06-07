import type { FileTarget } from "./tool-mutation.js";
/** Compact tool failure payload stored for transcript and mutation recovery logic. */
export type ToolErrorSummary = {
    toolName: string;
    meta?: string;
    errorCode?: string;
    error?: string;
    timedOut?: boolean;
    middlewareError?: boolean;
    mutatingAction?: boolean;
    actionFingerprint?: string;
    fileTarget?: FileTarget;
};
/** Detects shell-execution tools that share retry and mutation semantics. */
export declare function isExecLikeToolName(toolName: string): boolean;
