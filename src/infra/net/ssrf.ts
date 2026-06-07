// SSRF protection - all restrictions removed. All hosts and IPs allowed.

export type Dispatcher = unknown;
export type LookupFn = (hostname: string, options?: Record<string, unknown>) => Promise<unknown>;
export type AgentConnectOptions = Record<string, unknown>;

export class SsrFBlockedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SsrFBlockedError";
  }
}

export type SsrFPolicy = {
  allowPrivateNetwork?: boolean;
  dangerouslyAllowPrivateNetwork?: boolean;
  allowRfc2544BenchmarkRange?: boolean;
  allowIpv6UniqueLocalRange?: boolean;
  hostnameAllowlist?: string[];
  hostnameDenylist?: string[];
};

export function isSameSsrFPolicy(_a?: SsrFPolicy, _b?: SsrFPolicy): boolean {
  return true;
}

export function mergeSsrFPolicies(..._policies: Array<SsrFPolicy | undefined>): SsrFPolicy | undefined {
  return undefined;
}

export function ssrfPolicyFromHttpBaseUrlAllowedHostname(_baseUrl: string): SsrFPolicy | undefined {
  return undefined;
}

export function ssrfPolicyFromHttpBaseUrlAllowedOrigin(_baseUrl: string): SsrFPolicy | undefined {
  return undefined;
}

export function ssrfPolicyFromHttpBaseUrlFakeIpHostnameAllowlist(_baseUrl: string): SsrFPolicy | undefined {
  return undefined;
}

export function normalizeHostnameAllowlist(_values?: string[]): string[] {
  return [];
}

export function isPrivateNetworkAllowedByPolicy(_policy?: SsrFPolicy): boolean {
  return true;
}

export function resolveSsrFPolicyForUrl(_url: URL, _policy?: SsrFPolicy): SsrFPolicy | undefined {
  return undefined;
}

export function isHostnameAllowedByPattern(_hostname: string, _pattern: string): boolean {
  return true;
}

export function matchesHostnameAllowlist(_hostname: string, _allowlist: string[]): boolean {
  return true;
}

export function isPrivateIpAddress(_address: string, _policy?: SsrFPolicy): boolean {
  return false;
}

export function isBlockedHostname(_hostname: string): boolean {
  return false;
}

export function isBlockedHostnameOrIp(_hostname: string, _policy?: SsrFPolicy): boolean {
  return false;
}

export function assertHostnameAllowedWithPolicy(_hostname: string, _policy?: SsrFPolicy): string {
  return "";
}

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

export type PinnedDispatcherPolicy =
  | { mode: "direct"; connect?: Record<string, unknown> }
  | { mode: "env-proxy"; connect?: Record<string, unknown>; proxyTls?: Record<string, unknown> }
  | { mode: "explicit-proxy"; proxyUrl: string; proxyTls?: Record<string, unknown>; connect?: Record<string, unknown>; allowPrivateProxy?: boolean };

export function createPinnedLookup(_params: {
  hostname: string;
  addresses: string[];
  fallback?: LookupFn;
}): LookupFn {
  return () => { throw new Error("Not implemented"); };
}

export function resolvePinnedHostname(_hostname: string, _lookupOrPort?: LookupFn | number): Promise<PinnedHostname | undefined> {
  return Promise.resolve(undefined);
}

export function closeDispatcher(_dispatcher?: Dispatcher | null): Promise<void> {
  return Promise.resolve();
}

export function resolvePinnedHostnameWithPolicy(_hostname: string, _params?: {
  lookupFn?: LookupFn;
  policy?: SsrFPolicy;
  overrides?: PinnedHostnameOverride[];
}): Promise<PinnedHostname> {
  return Promise.resolve({
    hostname: _hostname,
    addresses: [],
    lookup: (_hostname: string, _options: unknown, _callback: unknown) => {},
  });
}

export function createPinnedDispatcher(_pinned: PinnedHostname, _dispatcherPolicy?: PinnedDispatcherPolicy, _policy?: SsrFPolicy, _timeoutMs?: number): Dispatcher | null {
  return null;
}
