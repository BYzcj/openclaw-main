import "./string-coerce-runtime-DuD9ozPx.js";
//#region extensions/browser/src/record-shared.ts
/**
* Small record/string coercion helpers shared by Browser setup and audits.
*/
/** Normalizes primitive string/number/boolean values to non-empty strings. */
function normalizeString(value) {
	if (typeof value === "string") return value.trim() || void 0;
	if (typeof value === "number" || typeof value === "boolean") return String(value);
}
//#endregion
export { normalizeString as t };
