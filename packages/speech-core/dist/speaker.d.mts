//#region packages/speech-core/speaker.d.ts
type SpeakerSelectionConfig = Record<string, unknown>;
/** Populate canonical and legacy speaker voice fields together. */
declare function withSpeakerSelectionCompat(config: SpeakerSelectionConfig | undefined): SpeakerSelectionConfig;
/** Fill legacy speaker fields only when callers have not set them explicitly. */
declare function withSpeakerSelectionFallbackCompat(config: SpeakerSelectionConfig | undefined): SpeakerSelectionConfig;
//#endregion
export { SpeakerSelectionConfig, withSpeakerSelectionCompat, withSpeakerSelectionFallbackCompat };