import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { RuntimeEnv } from "../runtime.js";
type RemovalResult = {
    ok: boolean;
    skipped?: boolean;
};
type CleanupResolvedPaths = {
    stateDir: string;
    configPath: string;
    oauthDir: string;
    configInsideState: boolean;
    oauthInsideState: boolean;
};
type RemovalOptions = {
    dryRun?: boolean;
    label?: string;
};
type StateRemovalOptions = {
    dryRun?: boolean;
    preservePaths?: readonly string[];
};
export declare function buildCleanupPlan(params: {
    cfg: OpenClawConfig | undefined;
    stateDir: string;
    configPath: string;
    oauthDir: string;
}): {
    configInsideState: boolean;
    oauthInsideState: boolean;
    workspaceDirs: string[];
};
export declare function isPathWithin(child: string, parent: string): boolean;
export declare function removePath(target: string, runtime: RuntimeEnv, opts?: RemovalOptions): Promise<RemovalResult>;
export declare function removeWorkspaceAttestationPaths(workspaceDirs: readonly string[], runtime: RuntimeEnv, opts?: RemovalOptions): Promise<void>;
export declare function removeStateAndLinkedPaths(cleanup: CleanupResolvedPaths, runtime: RuntimeEnv, opts?: StateRemovalOptions): Promise<void>;
export declare function removeWorkspaceDirs(workspaceDirs: readonly string[], runtime: RuntimeEnv, opts?: {
    dryRun?: boolean;
}): Promise<void>;
export declare function listAgentSessionDirs(stateDir: string): Promise<string[]>;
export {};
