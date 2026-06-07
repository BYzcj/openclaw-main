import type { OpenClawConfig } from "../../config/types.openclaw.js";
/**
 * Startup maintenance runner for optional channel plugin lifecycle hooks.
 */
type ChannelStartupLogger = {
    info?: (message: string) => void;
    warn?: (message: string) => void;
};
/**
 * Runs startup maintenance hooks for all loaded channel plugins.
 */
export declare function runChannelPluginStartupMaintenance(params: {
    cfg: OpenClawConfig;
    env?: NodeJS.ProcessEnv;
    log: ChannelStartupLogger;
    trigger?: string;
    logPrefix?: string;
}): Promise<void>;
export {};
