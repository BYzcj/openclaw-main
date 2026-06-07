import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { DoctorPrompter } from "./doctor-prompter.js";
export type LegacyFlatAuthProfileRepairResult = {
    detected: string[];
    changes: string[];
    configChanged?: boolean;
    warnings: string[];
};
export declare function maybeMigrateAuthProfileJsonStoresToSqlite(params: {
    cfg: OpenClawConfig;
    prompter: Pick<DoctorPrompter, "confirmAutoFix">;
    now?: () => number;
    env?: NodeJS.ProcessEnv;
}): Promise<LegacyFlatAuthProfileRepairResult>;
export declare function maybeRepairLegacyFlatAuthProfileStores(params: {
    cfg: OpenClawConfig;
    prompter: DoctorPrompter;
    now?: () => number;
    env?: NodeJS.ProcessEnv;
}): Promise<LegacyFlatAuthProfileRepairResult>;
export declare function maybeRepairCanonicalApiKeyFieldAlias(params: {
    cfg: OpenClawConfig;
    prompter: DoctorPrompter;
    now?: () => number;
    env?: NodeJS.ProcessEnv;
}): Promise<LegacyFlatAuthProfileRepairResult>;
export declare function maybeRepairOpenAICodexAuthConfig(cfg: OpenClawConfig, options?: {
    profileIdMap?: ReadonlyMap<string, string>;
}): {
    config: OpenClawConfig;
    changes: string[];
    warnings: string[];
};
export declare function collectOpenAICodexAuthProfileStoreIdMap(params: {
    cfg: OpenClawConfig;
    env?: NodeJS.ProcessEnv;
}): Map<string, string>;
export declare function maybeRepairOpenAICodexAuthProfileStores(params: {
    cfg: OpenClawConfig;
    now?: () => number;
    env?: NodeJS.ProcessEnv;
}): Promise<LegacyFlatAuthProfileRepairResult>;
