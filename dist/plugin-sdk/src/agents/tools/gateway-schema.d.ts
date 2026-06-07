import { Type } from "typebox";
/**
 * Shared TypeBox schema fragments for tools that call the Gateway.
 *
 * Keeping gateway options centralized prevents drift between tool schemas and
 * gateway call option parsing.
 */
/** Returns optional gateway URL/token/timeout schema properties for tool params. */
export declare function gatewayCallOptionSchemaProperties(): {
    gatewayUrl: Type.TOptional<Type.TString>;
    gatewayToken: Type.TOptional<Type.TString>;
    timeoutMs: Type.TOptional<Type.TInteger>;
};
