import type { OpenClawConfig } from "../config/types.openclaw.js";
export type InstallPolicyHealthOptions = {
    deep?: boolean;
    env?: NodeJS.ProcessEnv;
};
export declare function collectInstallPolicyHealthLines(cfg: OpenClawConfig, options?: InstallPolicyHealthOptions): Promise<string[]>;
export declare function noteInstallPolicyHealth(cfg: OpenClawConfig, options?: InstallPolicyHealthOptions): Promise<void>;
