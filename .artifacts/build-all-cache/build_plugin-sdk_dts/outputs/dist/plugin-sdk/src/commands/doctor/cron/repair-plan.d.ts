import type { CronJob } from "../../../cron/types.js";
export type CronLegacyIssueCounts = Partial<Record<string, number>>;
export declare function formatLegacyIssuePreview(issues: CronLegacyIssueCounts): string[];
export declare function mergeLegacyCronJobs(params: {
    currentJobs: Array<Record<string, unknown>>;
    legacyJobs: Array<Record<string, unknown>>;
}): {
    jobs: Array<Record<string, unknown>>;
    importedCount: number;
};
export declare function mergeRuntimeEntryIntoConfigJob(params: {
    job: Record<string, unknown>;
    runtimeEntry?: {
        updatedAtMs?: number;
        state?: Record<string, unknown>;
    };
}): Record<string, unknown>;
export declare function needsSqliteProjectionBackfill(params: {
    configJob: Record<string, unknown>;
    projectedJob?: CronJob;
}): boolean;
