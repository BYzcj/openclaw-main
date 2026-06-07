//#region packages/media-generation-core/src/model-ref.d.ts
/** Provider/model pair parsed from a generation model reference like `provider/model`. */
type ParsedGenerationModelRef = {
  provider: string;
  model: string;
};
/** Parses strict generation model refs and rejects missing provider or model segments. */
declare function parseGenerationModelRef(raw: string | undefined): ParsedGenerationModelRef | null;
//#endregion
export { ParsedGenerationModelRef, parseGenerationModelRef };