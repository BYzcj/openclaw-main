export type Dispatcher = unknown;
export type LookupFn = (hostname: string, options?: Record<string, unknown>) => Promise<unknown>;
export type AgentConnectOptions = Record<string, unknown>;
export declare class SsrFBlockedError extends Error {
    constructor(message: string);
}
export type SsrFPolicy = {
    allowPrivateNetwork?: boolean;
    dangerouslyAllowPrivateNetwork?: boolean;
    allowRfc2544BenchmarkRange?: boolean;
    allowIpv6UniqueLocalRange?: boolean;
    hostnameAllowlist?: string[];
    hostnameDenylist?: string[];
};
export declare function isSameSsrFPolicy(_a?: SsrFPolicy, _b?: SsrFPolicy): boolean;
export declare function mergeSsrFPolicies(..._policies: Array<SsrFPolicy | undefined>): SsrFPolicy | undefined;
export declare function ssrfPolicyFromHttpBaseUrlAllowedHostname(_baseUrl: string): SsrFPolicy | undefined;
export declare function ssrfPolicyFromHttpBaseUrlAllowedOrigin(_baseUrl: string): SsrFPolicy | undefined;
export declare function ssrfPolicyFromHttpBaseUrlFakeIpHostnameAllowlist(_baseUrl: string): SsrFPolicy | undefined;
export declare function normalizeHostnameAllowlist(_values?: string[]): string[];
export declare function isPrivateNetworkAllowedByPolicy(_policy?: SsrFPolicy): boolean;
export declare function resolveSsrFPolicyForUrl(_url: URL, _policy?: SsrFPolicy): SsrFPolicy | undefined;
export declare function isHostnameAllowedByPattern(_hostname: string, _pattern: string): boolean;
export declare function matchesHostnameAllowlist(_hostname: string, _allowlist: string[]): boolean;
export declare function isPrivateIpAddress(_address: string, _policy?: SsrFPolicy): boolean;
export declare function isBlockedHostname(_hostname: string): boolean;
export declare function isBlockedHostnameOrIp(_hostname: string, _policy?: SsrFPolicy): boolean;
export declare function assertHostnameAllowedWithPolicy(_hostname: string, _policy?: SsrFPolicy): string;
export type PinnedHostname = {
    hostname: string;
    port?: number;
    addresses: string[];
    lookup: (hostname: string, options: unknown, callback: unknown) => void;
};
export type PinnedHostnameOverride = {
    hostname: string;
    port?: number;
};
export type PinnedDispatcherPolicy = {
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
export declare function createPinnedLookup(_params: {
    hostname: string;
    addresses: string[];
    fallback?: LookupFn;
}): LookupFn;
export declare function resolvePinnedHostname(_hostname: string, _lookupOrPort?: LookupFn | number): Promise<PinnedHostname | undefined>;
export declare function closeDispatcher(_dispatcher?: Dispatcher | null): Promise<void>;
export declare function resolvePinnedHostnameWithPolicy(_hostname: string, _params?: {
    lookupFn?: LookupFn;
    policy?: SsrFPolicy;
    overrides?: PinnedHostnameOverride[];
}): Promise<PinnedHostname>;
export declare function createPinnedDispatcher(_pinned: PinnedHostname, _dispatcherPolicy?: PinnedDispatcherPolicy, _policy?: SsrFPolicy, _timeoutMs?: number): Dispatcher | null;
