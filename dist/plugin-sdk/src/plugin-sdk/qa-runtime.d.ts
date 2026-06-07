import type { Command } from "commander";
type QaRuntimeSurface = {
    defaultQaRuntimeModelForMode: (mode: string, options?: {
        alternate?: boolean;
        preferredLiveModel?: string;
    }) => string;
    startQaLiveLaneGateway: (...args: unknown[]) => Promise<unknown>;
};
export declare function loadQaRuntimeModule(): QaRuntimeSurface;
export declare function isQaRuntimeAvailable(): boolean;
export type LiveTransportQaCommandOptions = {
    repoRoot?: string;
    outputDir?: string;
    providerMode?: string;
    primaryModel?: string;
    alternateModel?: string;
    fastMode?: boolean;
    allowFailures?: boolean;
    failFast?: boolean;
    profile?: string;
    scenarioIds?: string[];
    listScenarios?: boolean;
    sutAccountId?: string;
    credentialSource?: string;
    credentialRole?: string;
};
export type LiveTransportQaCliRegistration = {
    commandName: string;
    register(qa: Command): void;
};
export type LiveTransportQaCredentialCliOptions = {
    sourceDescription?: string;
    roleDescription?: string;
};
export type LiveTransportQaCliRegistrationOptions = {
    commandName: string;
    credentialOptions?: LiveTransportQaCredentialCliOptions;
    defaultProviderMode: string;
    description: string;
    providerModeHelp: string;
    listScenariosHelp?: string;
    outputDirHelp: string;
    profileHelp?: string;
    failFastHelp?: string;
    allowFailuresHelp?: string;
    scenarioHelp: string;
    sutAccountHelp: string;
    run: (opts: LiveTransportQaCommandOptions) => Promise<void>;
};
export declare function createLazyCliRuntimeLoader<T>(load: () => Promise<T>): () => Promise<T>;
export declare function createLiveTransportQaCliRegistration(params: LiveTransportQaCliRegistrationOptions): LiveTransportQaCliRegistration;
export type QaReportCheck = {
    name: string;
    status: "pass" | "fail" | "skip";
    details?: string;
};
export type QaReportScenario = {
    name: string;
    status: "pass" | "fail" | "skip";
    details?: string;
    steps?: QaReportCheck[];
};
export { LIVE_TRANSPORT_BASELINE_STANDARD_SCENARIO_IDS, collectLiveTransportStandardScenarioCoverage, findMissingLiveTransportStandardScenarios, selectLiveTransportScenarios, type LiveTransportScenarioDefinition, type LiveTransportStandardScenarioId, } from "./qa-live-transport-scenarios.js";
export type QaDockerRunCommand = (command: string, args: string[], cwd: string) => Promise<{
    stdout: string;
    stderr: string;
}>;
export type QaDockerFetchLike = (input: string) => Promise<{
    ok: boolean;
}>;
export declare function renderQaMarkdownReport(params: {
    title: string;
    startedAt: Date;
    finishedAt: Date;
    checks?: QaReportCheck[];
    scenarios?: QaReportScenario[];
    timeline?: string[];
    notes?: string[];
}): string;
export declare function appendQaLiveLaneIssue(issues: string[], label: string, error: unknown): void;
export declare function buildQaLiveLaneArtifactsError(params: {
    heading: string;
    artifacts: Record<string, string>;
    details?: string[];
}): string;
export declare function printLiveTransportQaArtifacts(laneLabel: string, artifacts: Record<string, string>): void;
export declare function resolveQaDockerHostPort(preferredPort: number, pinned: boolean): Promise<number>;
export declare function createQaDockerRuntime(params: {
    auditContext: string;
    commandTimeoutMs?: number | null;
}): {
    execCommand: QaDockerRunCommand;
    fetchHealthUrl: (url: string) => Promise<{
        ok: boolean;
    }>;
    resolveComposeServiceUrl: (service: string, port: number, composeFile: string, repoRoot: string, runCommand: QaDockerRunCommand, fetchImpl?: QaDockerFetchLike) => Promise<string | null>;
    resolveHostPort: typeof resolveQaDockerHostPort;
    waitForDockerServiceHealth: (service: string, composeFile: string, repoRoot: string, runCommand: QaDockerRunCommand, sleepImpl: (ms: number) => Promise<unknown>, timeoutMs?: number, pollMs?: number) => Promise<void>;
    waitForHealth: (url: string, deps: {
        label?: string;
        composeFile?: string;
        fetchImpl: QaDockerFetchLike;
        sleepImpl: (ms: number) => Promise<unknown>;
        timeoutMs?: number;
        pollMs?: number;
    }) => Promise<void>;
};
export declare function startLiveTransportQaOutputTee(params: {
    fileName: string;
    outputDir: string;
}): Promise<{
    outputPath: string;
    stop(): Promise<void>;
}>;
