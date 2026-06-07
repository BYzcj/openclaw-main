import { getApiProvider } from "./api-registry.mjs";
//#region packages/llm-runtime/src/stream.ts
function resolveApiProvider(api) {
	const provider = getApiProvider(api);
	if (!provider) throw new Error(`No API provider registered for api: ${api}`);
	return provider;
}
/** Streams a provider turn through the registered implementation for the model API. */
function stream(model, context, options) {
	return resolveApiProvider(model.api).stream(model, context, options);
}
/** Runs a provider turn and resolves the final assistant message result. */
async function complete(model, context, options) {
	return stream(model, context, options).result();
}
/** Streams a simple provider turn through the registered implementation for the model API. */
function streamSimple(model, context, options) {
	return resolveApiProvider(model.api).streamSimple(model, context, options);
}
/** Runs a simple provider turn and resolves the final assistant message result. */
async function completeSimple(model, context, options) {
	return streamSimple(model, context, options).result();
}
//#endregion
export { complete, completeSimple, stream, streamSimple };
