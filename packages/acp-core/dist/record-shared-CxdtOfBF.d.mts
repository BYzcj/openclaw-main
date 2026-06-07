//#region packages/normalization-core/src/record-coerce.d.ts
/** Returns a non-array record or undefined. */
declare function asOptionalRecord(value: unknown): Record<string, unknown> | undefined;
//#endregion
export { asOptionalRecord as t };