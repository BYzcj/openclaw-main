import { type WriteStream } from "node:fs";
/**
 * Creates private temporary log files for tool output spillover.
 */
/** Opens a unique write stream with owner-only permissions. */
export declare function createPrivateTempWriteStream(prefix: string): {
    path: string;
    stream: WriteStream;
};
