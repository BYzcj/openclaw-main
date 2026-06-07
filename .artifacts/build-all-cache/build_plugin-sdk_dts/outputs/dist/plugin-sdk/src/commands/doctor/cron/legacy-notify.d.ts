export type LegacyNotifyMigrationOutcome = {
    changed: boolean;
    warnings: string[];
};
export declare function migrateLegacyNotifyFallback(params: {
    jobs: Array<Record<string, unknown>>;
    legacyWebhook?: string;
}): LegacyNotifyMigrationOutcome;
