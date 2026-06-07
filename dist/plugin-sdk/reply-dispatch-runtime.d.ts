import { r as CommandTurnContext } from "./templating-BGNLw_46.js";
import { v as resolveChunkMode } from "./outbound.types-Daj-QMhp.js";
import { r as ReplyPayload } from "./reply-payload-CtEwkJPV.js";
import { n as DispatchReplyWithDispatcher, t as DispatchReplyWithBufferedBlockDispatcher } from "./provider-dispatcher.types-3S3wUks-.js";
import { n as finalizeInboundContext } from "./inbound-context-BJaOSHgE.js";
import { n as generateConversationLabel } from "./conversation-label-generator-CiNpYT9q.js";

//#region src/plugin-sdk/reply-dispatch-runtime.d.ts
/** Dispatches a reply with buffered block support after lazy-loading the runtime dispatcher. */
declare const dispatchReplyWithBufferedBlockDispatcher: DispatchReplyWithBufferedBlockDispatcher;
/** Dispatches a reply through the provider dispatcher after lazy-loading runtime code. */
declare const dispatchReplyWithDispatcher: DispatchReplyWithDispatcher;
//#endregion
export { type CommandTurnContext, type DispatchReplyWithBufferedBlockDispatcher, type DispatchReplyWithDispatcher, type ReplyPayload, dispatchReplyWithBufferedBlockDispatcher, dispatchReplyWithDispatcher, finalizeInboundContext, generateConversationLabel, resolveChunkMode };