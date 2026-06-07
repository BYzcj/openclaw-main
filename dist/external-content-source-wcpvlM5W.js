//#region src/security/external-content-source.ts
function resolveHookExternalContentSource(_sessionKey) {}
function mapHookExternalContentSource(source) {
	return source === "gmail" ? "email" : "webhook";
}
function isExternalHookSession(_sessionKey) {
	return false;
}
//#endregion
export { mapHookExternalContentSource as n, resolveHookExternalContentSource as r, isExternalHookSession as t };
