import { qn as SpeechProviderPlugin } from "./types-D9orXm1n2.js";
import { c as DeepInfraSurfaceModel } from "./provider-models-r0vZuzba.js";
//#region extensions/deepinfra/speech-provider.d.ts
declare function buildDeepInfraSpeechProvider(options?: {
  ttsModels?: readonly DeepInfraSurfaceModel[];
}): SpeechProviderPlugin;
//#endregion
export { buildDeepInfraSpeechProvider as t };