export { channelRouteFromDeliveryContext, deliveryContextFromChannelRoute, deliveryContextFromSession, deliveryContextKey, mergeDeliveryContext, normalizeDeliveryContext, normalizeSessionDeliveryFields, } from "./delivery-context.shared.js";
export type { DeliveryContext, DeliveryContextSessionSource } from "./delivery-context.types.js";
type ConversationTargetParams = {
    channel?: string;
    conversationId?: string | number;
    parentConversationId?: string | number;
};
/** Formats a conversation id into a deliverable target, using plugin hooks before generic fallback. */
export declare function formatConversationTarget(params: ConversationTargetParams): string | undefined;
/** Resolves a channel conversation into target/thread fields for delivery routing. */
export declare function resolveConversationDeliveryTarget(params: {
    channel?: string;
    conversationId?: string | number;
    parentConversationId?: string | number;
}): {
    to?: string;
    threadId?: string;
};
