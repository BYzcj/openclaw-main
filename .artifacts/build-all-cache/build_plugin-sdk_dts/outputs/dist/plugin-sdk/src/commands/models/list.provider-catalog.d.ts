import type { OpenClawConfig } from "../../config/types.openclaw.js";
import type { Model } from "../../llm/types.js";
import type { PluginMetadataSnapshot } from "../../plugins/plugin-metadata-snapshot.types.js";
import { type PluginRegistrySnapshot } from "../../plugins/plugin-registry.js";
export declare function resolveProviderCatalogPluginIdsForFilter(params: {
    cfg: OpenClawConfig;
    env?: NodeJS.ProcessEnv;
    providerFilter: string;
    registryIndex?: PluginRegistrySnapshot;
    metadataSnapshot?: PluginMetadataSnapshot;
}): Promise<string[] | undefined>;
export declare function hasProviderStaticCatalogForFilter(params: {
    cfg: OpenClawConfig;
    env?: NodeJS.ProcessEnv;
    providerFilter: string;
    registryIndex?: PluginRegistrySnapshot;
    metadataSnapshot?: PluginMetadataSnapshot;
}): Promise<boolean>;
export declare function loadProviderCatalogModelsForList(params: {
    cfg: OpenClawConfig;
    agentDir: string;
    env?: NodeJS.ProcessEnv;
    providerFilter?: string;
    staticOnly?: boolean;
    registryIndex?: PluginRegistrySnapshot;
    metadataSnapshot?: PluginMetadataSnapshot;
}): Promise<Model[]>;
