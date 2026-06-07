import type { OpenClawConfig } from "../../config/types.openclaw.js";
import type { PluginMetadataSnapshot } from "../../plugins/plugin-metadata-snapshot.js";
type ProviderAliasSource = {
    cfg: OpenClawConfig;
    metadataSnapshot?: Pick<PluginMetadataSnapshot, "manifestRegistry">;
};
export declare function createModelCatalogProviderAliasCanonicalizer(params: ProviderAliasSource): {
    provider: (provider: string) => string;
    ref: <TRef extends {
        provider: string;
    }>(ref: TRef) => TRef;
};
export declare function canonicalizeModelCatalogProviderAlias(provider: string, params: ProviderAliasSource): string;
export declare function canonicalizeModelCatalogProviderRef<TRef extends {
    provider: string;
}>(ref: TRef, params: ProviderAliasSource): TRef;
export {};
