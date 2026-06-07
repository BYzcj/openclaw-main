//#region packages/normalization-core/src/string-coerce.d.ts
/** Trims string input and returns undefined for non-strings or empty strings. */
declare function normalizeOptionalString(value: unknown): string | undefined;
//#endregion
export { normalizeOptionalString as t };