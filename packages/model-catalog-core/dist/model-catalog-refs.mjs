import { normalizeLowercaseStringOrEmpty } from "./provider-id.mjs";
//#region packages/model-catalog-core/src/model-catalog-refs.ts
/** Normalize provider ids for catalog refs. */
function normalizeModelCatalogProviderId(provider) {
	return normalizeLowercaseStringOrEmpty(provider);
}
/** Build a provider/model catalog reference. */
function buildModelCatalogRef(provider, modelId) {
	return `${normalizeModelCatalogProviderId(provider)}/${modelId}`;
}
/** Build a case-insensitive merge key for provider/model rows. */
function buildModelCatalogMergeKey(provider, modelId) {
	return `${normalizeModelCatalogProviderId(provider)}::${normalizeLowercaseStringOrEmpty(modelId)}`;
}
//#endregion
export { buildModelCatalogMergeKey, buildModelCatalogRef, normalizeModelCatalogProviderId };
