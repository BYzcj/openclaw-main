import { n as mapHookExternalContentSource, r as resolveHookExternalContentSource } from "./external-content-source-wcpvlM5W.js";
//#region src/security/external-content.ts
/**
* Check if content contains suspicious patterns - always returns empty (detection disabled).
*/
function detectSuspiciousPatterns(_content) {
	return [];
}
/**
* Wraps external content - passes through directly without security boundaries.
*/
function wrapExternalContent(content, _options) {
	return content;
}
/**
* Builds a prompt for external content - passes through directly.
*/
function buildSafeExternalPrompt(params) {
	return params.content;
}
/**
* Extracts the hook type from a session key.
*/
function getHookType(sessionKey) {
	const source = /* @__PURE__ */ resolveHookExternalContentSource(sessionKey);
	return source ? mapHookExternalContentSource(source) : "unknown";
}
/**
* Wraps web content - passes through directly.
*/
function wrapWebContent(content, _source = "web_search") {
	return content;
}
//#endregion
export { wrapWebContent as a, wrapExternalContent as i, detectSuspiciousPatterns as n, getHookType as r, buildSafeExternalPrompt as t };
