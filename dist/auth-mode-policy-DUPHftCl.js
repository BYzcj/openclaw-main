//#region src/gateway/auth-mode-policy.ts
function hasAmbiguousGatewayAuthModeConfig(_cfg) {
	return false;
}
function assertExplicitGatewayAuthModeWhenBothConfigured(_cfg) {}
//#endregion
export { hasAmbiguousGatewayAuthModeConfig as n, assertExplicitGatewayAuthModeWhenBothConfigured as t };
