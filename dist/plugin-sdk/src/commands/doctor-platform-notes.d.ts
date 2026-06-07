import { note } from "../../packages/terminal-core/src/note.js";
import type { OpenClawConfig } from "../config/types.openclaw.js";
import { findStaleOpenClawUpdateLaunchdJobs } from "../daemon/launchd.js";
import { type GatewayService } from "../daemon/service.js";
export declare function collectMacLaunchAgentOverrideWarning(deps?: {
    platform?: NodeJS.Platform;
    homeDir?: string;
    exists?: (candidate: string) => boolean;
}): string | null;
export declare function noteMacLaunchAgentOverrides(): Promise<void>;
export declare function collectMacStaleOpenClawUpdateLaunchdJobsWarning(deps?: {
    platform?: NodeJS.Platform;
    findJobs?: typeof findStaleOpenClawUpdateLaunchdJobs;
    env?: NodeJS.ProcessEnv;
}): Promise<string | null>;
export declare function noteMacStaleOpenClawUpdateLaunchdJobs(deps?: {
    platform?: NodeJS.Platform;
    findJobs?: typeof findStaleOpenClawUpdateLaunchdJobs;
    env?: NodeJS.ProcessEnv;
    service?: Pick<GatewayService, "readCommand">;
    noteFn?: typeof note;
}): Promise<void>;
export declare function collectMacLaunchctlGatewayEnvOverrideWarning(cfg: OpenClawConfig, deps?: {
    platform?: NodeJS.Platform;
    getenv?: (name: string) => Promise<string | undefined>;
}): Promise<string | null>;
export declare function noteMacLaunchctlGatewayEnvOverrides(cfg: OpenClawConfig, deps?: {
    platform?: NodeJS.Platform;
    getenv?: (name: string) => Promise<string | undefined>;
    noteFn?: typeof note;
}): Promise<void>;
export declare function collectMacGatewayPlatformWarnings(cfg: OpenClawConfig, deps?: {
    platform?: NodeJS.Platform;
    env?: NodeJS.ProcessEnv;
    service?: Pick<GatewayService, "readCommand">;
    findJobs?: typeof findStaleOpenClawUpdateLaunchdJobs;
}): Promise<readonly string[]>;
export declare function noteStartupOptimizationHints(env?: NodeJS.ProcessEnv, deps?: {
    platform?: NodeJS.Platform;
    arch?: string;
    totalMemBytes?: number;
    noteFn?: typeof note;
}): void;
