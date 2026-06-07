import type { CallGatewayOptions } from "../../gateway/call.js";
/**
 * Local Gateway method stub used when session tools run in embedded mode.
 *
 * It implements only the Gateway methods needed by session tools and rejects
 * everything else so callers do not accidentally depend on partial behavior.
 */
type EmbeddedCallGateway = <T = Record<string, unknown>>(opts: CallGatewayOptions) => Promise<T>;
/** Creates a local callGateway replacement for supported session methods. */
export declare function createEmbeddedCallGateway(): EmbeddedCallGateway;
export {};
