import type { ModelCatalogEntry } from "../../agents/model-catalog.js";
import type { GatewayRequestContext } from "./types.js";
/** Loads the gateway model catalog with a short timeout and one-time slow logs. */
export declare function loadOptionalServerMethodModelCatalog(context: GatewayRequestContext, surface: string, options?: {
    logOnceKey?: string;
}): Promise<ModelCatalogEntry[] | undefined>;
