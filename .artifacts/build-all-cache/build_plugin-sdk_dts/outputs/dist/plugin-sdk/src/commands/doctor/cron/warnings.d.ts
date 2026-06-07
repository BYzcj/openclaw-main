import type { OpenClawConfig } from "../../../config/types.openclaw.js";
type CrontabReader = () => Promise<{
    stdout?: unknown;
    stderr?: unknown;
}>;
export declare function noteCronModelOverrides(params: {
    cfg: OpenClawConfig;
    jobs: Array<Record<string, unknown>>;
    storePath: string;
}): void;
export declare function collectLegacyWhatsAppCrontabHealthWarning(params?: {
    platform?: NodeJS.Platform;
    readCrontab?: CrontabReader;
}): Promise<string | null>;
export declare function noteLegacyWhatsAppCrontabHealthCheck(params?: {
    platform?: NodeJS.Platform;
    readCrontab?: CrontabReader;
}): Promise<void>;
export {};
