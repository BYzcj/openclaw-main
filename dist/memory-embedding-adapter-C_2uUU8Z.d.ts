import { i as MemoryEmbeddingProviderAdapter } from "./memory-embedding-providers-D7KqE4c6.js";
import { c as DeepInfraSurfaceModel } from "./provider-models-r0vZuzba.js";
//#region extensions/deepinfra/memory-embedding-adapter.d.ts
declare function buildDeepInfraMemoryEmbeddingAdapter(options?: {
  embedModels?: readonly DeepInfraSurfaceModel[];
}): MemoryEmbeddingProviderAdapter;
declare const deepinfraMemoryEmbeddingProviderAdapter: MemoryEmbeddingProviderAdapter;
//#endregion
export { deepinfraMemoryEmbeddingProviderAdapter as n, buildDeepInfraMemoryEmbeddingAdapter as t };