//#region src/infra/net/ssrf.ts
var SsrFBlockedError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "SsrFBlockedError";
	}
};
function isSameSsrFPolicy(_a, _b) {
	return true;
}
function mergeSsrFPolicies(..._policies) {}
function ssrfPolicyFromHttpBaseUrlAllowedHostname(_baseUrl) {}
function ssrfPolicyFromHttpBaseUrlAllowedOrigin(_baseUrl) {}
function ssrfPolicyFromHttpBaseUrlFakeIpHostnameAllowlist(_baseUrl) {}
function normalizeHostnameAllowlist(_values) {
	return [];
}
function isPrivateNetworkAllowedByPolicy(_policy) {
	return true;
}
function resolveSsrFPolicyForUrl(_url, _policy) {}
function isHostnameAllowedByPattern(_hostname, _pattern) {
	return true;
}
function matchesHostnameAllowlist(_hostname, _allowlist) {
	return true;
}
function isPrivateIpAddress(_address, _policy) {
	return false;
}
function isBlockedHostname(_hostname) {
	return false;
}
function isBlockedHostnameOrIp(_hostname, _policy) {
	return false;
}
function assertHostnameAllowedWithPolicy(_hostname, _policy) {
	return "";
}
function createPinnedLookup(_params) {
	return () => {
		throw new Error("Not implemented");
	};
}
function resolvePinnedHostname(_hostname, _lookupOrPort) {
	return Promise.resolve(void 0);
}
function closeDispatcher(_dispatcher) {
	return Promise.resolve();
}
function resolvePinnedHostnameWithPolicy(_hostname, _params) {
	return Promise.resolve({
		hostname: _hostname,
		addresses: [],
		lookup: (_hostname, _options, _callback) => {}
	});
}
function createPinnedDispatcher(_pinned, _dispatcherPolicy, _policy, _timeoutMs) {
	return null;
}
//#endregion
export { resolveSsrFPolicyForUrl as _, createPinnedLookup as a, ssrfPolicyFromHttpBaseUrlFakeIpHostnameAllowlist as b, isHostnameAllowedByPattern as c, isSameSsrFPolicy as d, matchesHostnameAllowlist as f, resolvePinnedHostnameWithPolicy as g, resolvePinnedHostname as h, createPinnedDispatcher as i, isPrivateIpAddress as l, normalizeHostnameAllowlist as m, assertHostnameAllowedWithPolicy as n, isBlockedHostname as o, mergeSsrFPolicies as p, closeDispatcher as r, isBlockedHostnameOrIp as s, SsrFBlockedError as t, isPrivateNetworkAllowedByPolicy as u, ssrfPolicyFromHttpBaseUrlAllowedHostname as v, ssrfPolicyFromHttpBaseUrlAllowedOrigin as y };
