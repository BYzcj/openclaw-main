import { type OpenClawConfig } from "../config/config.js";
import { type PluginMetadataSnapshot } from "../plugins/plugin-metadata-snapshot.js";
export { resetModelsJsonReadyCacheForTest } from "./models-config-state.js";
/** Best-effort chmod for generated models.json and plugin catalog files. */
export declare function ensureModelsFileModeForModelsJson(pathname: string): Promise<void>;
/** Atomic private-file-store write used by models.json generation. */
export declare function writeModelsFileAtomicForModelsJson(targetPath: string, contents: string): Promise<void>;
/** Ensures models.json and plugin catalog sidecars are current for an agent. */
export declare function ensureOpenClawModelsJson(config?: OpenClawConfig, agentDirOverride?: string, options?: {
    pluginMetadataSnapshot?: Pick<PluginMetadataSnapshot, "index" | "manifestRegistry" | "owners">;
    workspaceDir?: string;
    providerDiscoveryProviderIds?: readonly string[];
    providerDiscoveryTimeoutMs?: number;
    providerDiscoveryEntriesOnly?: boolean;
}): Promise<{
    agentDir: string;
    wrote: boolean;
}>;
