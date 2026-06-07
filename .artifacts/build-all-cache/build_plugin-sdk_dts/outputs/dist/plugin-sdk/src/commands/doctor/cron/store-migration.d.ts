type CronStoreIssueKey = "jobId" | "missingId" | "nonStringId" | "legacyScheduleString" | "legacyScheduleCron" | "legacyPayloadKind" | "legacyPayloadCodexModel" | "legacyPayloadProvider" | "legacyTopLevelPayloadFields" | "legacyTopLevelDeliveryFields" | "legacyDeliveryMode" | "invalidSchedule" | "invalidPayload";
type CronStoreIssues = Partial<Record<CronStoreIssueKey, number>>;
type NormalizeCronStoreJobsResult = {
    issues: CronStoreIssues;
    jobs: Array<Record<string, unknown>>;
    mutated: boolean;
    removedJobs: Array<{
        job: Record<string, unknown>;
        reason: string;
        sourceIndex: number;
    }>;
};
export declare function normalizeStoredCronJobs(jobs: Array<Record<string, unknown>>): NormalizeCronStoreJobsResult;
export {};
