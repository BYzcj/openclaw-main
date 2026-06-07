import "./undici-runtime-CdQVyjAR.js";
import "./node-proxy-agent-CWnkEd0Y.js";
import "./proxy-fetch-Djji7SND.js";
import "./fetch-DHm-r-6q.js";
//#region src/plugin-sdk/fetch-runtime.ts
function withTrustedEnvProxyGuardedFetchMode(params) {
	return {
		...params,
		mode: "trusted_env_proxy"
	};
}
//#endregion
export { withTrustedEnvProxyGuardedFetchMode as t };
