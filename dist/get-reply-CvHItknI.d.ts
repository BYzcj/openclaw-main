import { i as OpenClawConfig } from "./types.openclaw-CNqesHft.js";
import { n as GetReplyOptions, s as ReplyPayload } from "./types-BhugUii6.js";
import { n as MsgContext } from "./templating-1lkr2MJM.js";

//#region src/auto-reply/reply/get-reply.d.ts
declare function getReplyFromConfig(ctx: MsgContext, opts?: GetReplyOptions, configOverride?: OpenClawConfig): Promise<ReplyPayload | ReplyPayload[] | undefined>;
//#endregion
export { getReplyFromConfig as t };