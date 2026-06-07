//#region src/security/context-visibility.ts
function evaluateSupplementalContextVisibility(params) {
	return {
		include: true,
		reason: "mode_all"
	};
}
function shouldIncludeSupplementalContext(params) {
	return true;
}
function filterSupplementalContextItems(params) {
	const { items } = params;
	return {
		items,
		omitted: 0
	};
}
//#endregion
export { filterSupplementalContextItems as n, shouldIncludeSupplementalContext as r, evaluateSupplementalContextVisibility as t };
