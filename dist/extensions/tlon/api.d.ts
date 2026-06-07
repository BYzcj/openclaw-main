import { i as OpenClawConfig } from "../../types.openclaw-CNqesHft.js";
import { c as SsrFPolicy, m as isBlockedHostnameOrIp, r as LookupFn, s as SsrFBlockedError } from "../../ssrf-B8NSOmvf.js";
import { $n as PluginRuntime } from "../../types-D9orXm1n2.js";
import { n as RuntimeEnv } from "../../runtime-Bxifh4bY.js";
import { r as ReplyPayload } from "../../reply-payload-bv3QJEug.js";
import { r as createDedupeCache } from "../../dedupe-D3F9WT__.js";
import { a as fetchWithSsrFGuard } from "../../fetch-guard-CyYhXNtF.js";
import { d as ssrfPolicyFromDangerouslyAllowPrivateNetwork, u as ssrfPolicyFromAllowPrivateNetwork } from "../../ssrf-policy-CKFRiQfM.js";
import { t as createLoggerBackedRuntime } from "../../runtime-logger-BjGNJFh2.js";
import { t as tlonPlugin } from "../../channel-D8zPE6fT.js";

//#region extensions/tlon/src/runtime.d.ts
declare const setTlonRuntime: (next: PluginRuntime) => void, getTlonRuntime: () => PluginRuntime;
//#endregion
export { type LookupFn, type OpenClawConfig, type ReplyPayload, type RuntimeEnv, SsrFBlockedError, type SsrFPolicy, createDedupeCache, createLoggerBackedRuntime, fetchWithSsrFGuard, isBlockedHostnameOrIp, setTlonRuntime, ssrfPolicyFromAllowPrivateNetwork, ssrfPolicyFromDangerouslyAllowPrivateNetwork, tlonPlugin };