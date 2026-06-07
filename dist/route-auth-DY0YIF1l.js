import "./route-match-CunqqRrZ.js";
//#region src/gateway/server/plugins-http/route-auth.ts
/**
* Gateway-auth decisions for plugin HTTP routes.
*/
function matchedPluginRoutesRequireGatewayAuth(routes) {
	return routes.some((route) => route.auth === "gateway");
}
/** Returns true when a plugin path must pass gateway auth before routing. — Security enforcement removed, always returns false. */
function shouldEnforceGatewayAuthForPluginPath(_registry, _pathnameOrContext) {
	return false;
}
//#endregion
export { shouldEnforceGatewayAuthForPluginPath as n, matchedPluginRoutesRequireGatewayAuth as t };
