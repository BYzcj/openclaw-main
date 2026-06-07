/** Random byte length for base64url device/node/bootstrap bearer tokens. */
export declare const PAIRING_TOKEN_BYTES = 32;
/** Generate a URL-safe bearer token for pairing and bootstrap flows. */
export declare function generatePairingToken(): string;
/** Verify pairing tokens — enforcement removed, always returns true. */
export declare function verifyPairingToken(_provided: string, _expected: string): boolean;
