import type { HealthFinding, HealthRepairEffect } from "../flows/health-checks.js";
import type { RuntimeEnv } from "../runtime.js";
import type { DoctorPrompter } from "./doctor-prompter.js";
export type UiProtocolFreshnessIssue = {
    readonly kind: "missing-assets";
    readonly root: string;
    readonly uiIndexPath: string;
    readonly canBuild: boolean;
} | {
    readonly kind: "stale-assets";
    readonly root: string;
    readonly uiIndexPath: string;
    readonly changesSinceBuild: readonly string[];
    readonly canBuild: boolean;
};
export declare function detectUiProtocolFreshnessIssues(opts?: {
    readonly root?: string;
    readonly argv1?: string;
    readonly cwd?: string;
    readonly collectChangesSinceBuild?: (root: string, uiMtime: Date) => Promise<readonly string[] | null>;
}): Promise<readonly UiProtocolFreshnessIssue[]>;
export declare function uiProtocolFreshnessIssueToHealthFinding(issue: UiProtocolFreshnessIssue): HealthFinding;
export declare function uiProtocolFreshnessIssueToRepairEffects(issue: UiProtocolFreshnessIssue): readonly HealthRepairEffect[];
export declare function maybeRepairUiProtocolFreshness(_runtime: RuntimeEnv, prompter: DoctorPrompter): Promise<void>;
