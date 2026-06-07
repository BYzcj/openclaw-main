import { n as MsgContext } from "./templating-1lkr2MJM.js";
import { n as GroupKeyResolution } from "./types-Du2nsw23.js";
import { t as InboundLastRouteUpdate } from "./session.types-BmxJ-RPI.js";

//#region src/channels/session.d.ts
declare function recordInboundSession(params: {
  storePath: string;
  sessionKey: string;
  ctx: MsgContext;
  groupResolution?: GroupKeyResolution | null;
  createIfMissing?: boolean;
  updateLastRoute?: InboundLastRouteUpdate;
  onRecordError: (err: unknown) => void;
  trackSessionMetaTask?: (task: Promise<unknown>) => void;
}): Promise<void>;
//#endregion
export { recordInboundSession as t };