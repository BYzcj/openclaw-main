import type { ModelCatalogEntry } from "../../agents/model-catalog.types.js";
import type { GatewayRequestContext } from "./types.js";
export declare function buildModelsListResult(params: {
    context: GatewayRequestContext;
    agentId?: string;
    params: Record<string, unknown>;
}): Promise<{
    models: ModelCatalogEntry[];
}>;
