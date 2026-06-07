import { t as ChannelPlugin } from "./types.plugin-BZZ5WxyR.js";
import { s as SignalProbe$1, t as ResolvedSignalAccount } from "./accounts-5bNCZ5gM.js";

//#region extensions/signal/src/channel.d.ts
type SignalProbe = SignalProbe$1;
declare const signalPlugin: ChannelPlugin<ResolvedSignalAccount, SignalProbe>;
//#endregion
export { signalPlugin as t };