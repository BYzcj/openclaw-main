//#region packages/model-catalog-core/src/model-catalog-refs.d.ts
/** Normalize provider ids for catalog refs. */
declare function normalizeModelCatalogProviderId(provider: string): string;
/** Build a provider/model catalog reference. */
declare function buildModelCatalogRef(provider: string, modelId: string): string;
/** Build a case-insensitive merge key for provider/model rows. */
declare function buildModelCatalogMergeKey(provider: string, modelId: string): string;
//#endregion
export { buildModelCatalogMergeKey, buildModelCatalogRef, normalizeModelCatalogProviderId };