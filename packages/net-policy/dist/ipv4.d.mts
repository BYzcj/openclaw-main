//#region packages/net-policy/src/ipv4.d.ts
/** Validates the custom-bind IPv4 input and returns the user-facing error text. */
declare function validateDottedDecimalIPv4Input(value: string | undefined): string | undefined;
/** @deprecated Use validateDottedDecimalIPv4Input. */
declare function validateIPv4AddressInput(value: string | undefined): string | undefined;
//#endregion
export { validateDottedDecimalIPv4Input, validateIPv4AddressInput };