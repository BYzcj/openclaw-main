import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { RuntimeEnv } from "../runtime.js";
import type { WizardPrompter } from "../wizard/prompts.js";
export type RuntimePluginInstallDescriptor = {
    pluginId: string;
    label: string;
    npmSpec: string;
    warningLabel: string;
};
export type RuntimePluginInstallResult = {
    cfg: OpenClawConfig;
    required: boolean;
    installed: boolean;
    status?: "installed" | "skipped" | "failed" | "timed_out";
};
export type RuntimePluginSelection = (params: {
    cfg: OpenClawConfig;
    model?: string;
}) => boolean;
export type RuntimePluginEnsureParams = {
    cfg: OpenClawConfig;
    model?: string;
    prompter: WizardPrompter;
    runtime: RuntimeEnv;
    workspaceDir?: string;
};
export type RuntimePluginRepairParams = {
    cfg: OpenClawConfig;
    model?: string;
    env?: NodeJS.ProcessEnv;
};
export type RuntimePluginModelSelectionHelpers = {
    ensure: (params: RuntimePluginEnsureParams) => Promise<RuntimePluginInstallResult>;
    repair: (params: RuntimePluginRepairParams) => Promise<{
        required: boolean;
        changes: string[];
        warnings: string[];
    }>;
};
export declare function ensureRuntimePluginForModelSelection(params: {
    cfg: OpenClawConfig;
    model?: string;
    prompter: WizardPrompter;
    runtime: RuntimeEnv;
    workspaceDir?: string;
    descriptor: RuntimePluginInstallDescriptor;
    shouldEnsure: RuntimePluginSelection;
}): Promise<RuntimePluginInstallResult>;
export declare function repairRuntimePluginInstallForModelSelection(params: {
    cfg: OpenClawConfig;
    model?: string;
    env?: NodeJS.ProcessEnv;
    descriptor: RuntimePluginInstallDescriptor;
    shouldEnsure: RuntimePluginSelection;
}): Promise<{
    required: boolean;
    changes: string[];
    warnings: string[];
}>;
export declare function createRuntimePluginModelSelectionHelpers(params: {
    descriptor: RuntimePluginInstallDescriptor;
    shouldEnsure: RuntimePluginSelection;
}): RuntimePluginModelSelectionHelpers;
