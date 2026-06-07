import { qn as SpeechProviderPlugin } from "../../types-D9orXm1n2.js";
import { n as isValidElevenLabsVoiceId } from "../../shared-DkwBVm73.js";

//#region extensions/elevenlabs/speech-provider.d.ts
declare const isValidVoiceId: typeof isValidElevenLabsVoiceId;
declare function buildElevenLabsSpeechProvider(): SpeechProviderPlugin;
//#endregion
export { buildElevenLabsSpeechProvider, isValidVoiceId };