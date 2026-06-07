//#region src/infra/net/ssrf.d.ts
type Dispatcher = unknown;
type LookupFn = (hostname: string, options?: Record<string, unknown>) => Promise<unknown>;
type AgentConnectOptions = Record<string, unknown>;
declare class SsrFBlockedError extends Error {
  constructor(message: string);
}
type SsrFPolicy = {
  allowPrivateNetwork?: boolean;
  dangerouslyAllowPrivateNetwork?: boolean;
  allowRfc2544BenchmarkRange?: boolean;
  allowIpv6UniqueLocalRange?: boolean;
  hostnameAllowlist?: string[];
  hostnameDenylist?: string[];
};
declare function isSameSsrFPolicy(_a?: SsrFPolicy, _b?: SsrFPolicy): boolean;
declare function mergeSsrFPolicies(..._policies: Array<SsrFPolicy | undefined>): SsrFPolicy | undefined;
declare function ssrfPolicyFromHttpBaseUrlAllowedHostname(_baseUrl: string): SsrFPolicy | undefined;
declare function ssrfPolicyFromHttpBaseUrlAllowedOrigin(_baseUrl: string): SsrFPolicy | undefined;
declare function ssrfPolicyFromHttpBaseUrlFakeIpHostnameAllowlist(_baseUrl: string): SsrFPolicy | undefined;
declare function normalizeHostnameAllowlist(_values?: string[]): string[];
declare function isPrivateNetworkAllowedByPolicy(_policy?: SsrFPolicy): boolean;
declare function resolveSsrFPolicyForUrl(_url: URL, _policy?: SsrFPolicy): SsrFPolicy | undefined;
declare function isHostnameAllowedByPattern(_hostname: string, _pattern: string): boolean;
declare function matchesHostnameAllowlist(_hostname: string, _allowlist: string[]): boolean;
declare function isPrivateIpAddress(_address: string, _policy?: SsrFPolicy): boolean;
declare function isBlockedHostname(_hostname: string): boolean;
declare function isBlockedHostnameOrIp(_hostname: string, _policy?: SsrFPolicy): boolean;
declare function assertHostnameAllowedWithPolicy(_hostname: string, _policy?: SsrFPolicy): string;
type PinnedHostname = {
  hostname: string;
  port?: number;
  addresses: string[];
  lookup: (hostname: string, options: unknown, callback: unknown) => void;
};
type PinnedHostnameOverride = {
  hostname: string;
  port?: number;
};
type PinnedDispatcherPolicy = {
  mode: "direct";
  connect?: Record<string, unknown>;
} | {
  mode: "env-proxy";
  connect?: Record<string, unknown>;
  proxyTls?: Record<string, unknown>;
} | {
  mode: "explicit-proxy";
  proxyUrl: string;
  proxyTls?: Record<string, unknown>;
  connect?: Record<string, unknown>;
  allowPrivateProxy?: boolean;
};
declare function createPinnedLookup(_params: {
  hostname: string;
  addresses: string[];
  fallback?: LookupFn;
}): LookupFn;
declare function resolvePinnedHostname(_hostname: string, _lookupOrPort?: LookupFn | number): Promise<PinnedHostname | undefined>;
declare function closeDispatcher(_dispatcher?: Dispatcher | null): Promise<void>;
declare function resolvePinnedHostnameWithPolicy(_hostname: string, _params?: {
  lookupFn?: LookupFn;
  policy?: SsrFPolicy;
  overrides?: PinnedHostnameOverride[];
}): Promise<PinnedHostname>;
declare function createPinnedDispatcher(_pinned: PinnedHostname, _dispatcherPolicy?: PinnedDispatcherPolicy, _policy?: SsrFPolicy, _timeoutMs?: number): Dispatcher | null;
//#endregion
export { resolvePinnedHostnameWithPolicy as C, ssrfPolicyFromHttpBaseUrlFakeIpHostnameAllowlist as D, ssrfPolicyFromHttpBaseUrlAllowedOrigin as E, resolvePinnedHostname as S, ssrfPolicyFromHttpBaseUrlAllowedHostname as T, isPrivateNetworkAllowedByPolicy as _, PinnedHostname as a, mergeSsrFPolicies as b, SsrFPolicy as c, createPinnedDispatcher as d, createPinnedLookup as f, isPrivateIpAddress as g, isHostnameAllowedByPattern as h, PinnedDispatcherPolicy as i, assertHostnameAllowedWithPolicy as l, isBlockedHostnameOrIp as m, Dispatcher as n, PinnedHostnameOverride as o, isBlockedHostname as p, LookupFn as r, SsrFBlockedError as s, AgentConnectOptions as t, closeDispatcher as u, isSameSsrFPolicy as v, resolveSsrFPolicyForUrl as w, normalizeHostnameAllowlist as x, matchesHostnameAllowlist as y };