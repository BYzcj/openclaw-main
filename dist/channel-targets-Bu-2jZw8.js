import { a as normalizeChannelId, t as getChannelPlugin } from "./registry-Dt9mRYgH.js";
import "./chat-target-prefixes-BbJbS9z-.js";
//#region src/channels/plugins/tts-capabilities.ts
function resolveChannelTtsVoiceDelivery(channel) {
	const channelId = normalizeChannelId(channel);
	if (!channelId) return;
	return getChannelPlugin(channelId)?.capabilities.tts?.voice;
}
//#endregion
export { resolveChannelTtsVoiceDelivery as t };
