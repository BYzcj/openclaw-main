import { n as MsgContext } from "./templating-BGNLw_46.js";
import { n as GroupKeyResolution } from "./types-DOgjXxfi.js";
import { t as InboundLastRouteUpdate } from "./session.types-CpZStJmk.js";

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