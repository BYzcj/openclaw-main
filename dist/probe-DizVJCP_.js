import { i as formatErrorMessage } from "./errors-DL7HjKAv.js";
import { u as withTimeout } from "./fs-safe-42PemqJe.js";
import "./error-runtime-B7Lc2FLc.js";
import "./text-utility-runtime-EYpLT_Hd.js";
import { t as MessagingApiClient } from "./messagingApiClient-BbT3lkUV.js";
//#region extensions/line/src/probe.ts
async function probeLineBot(channelAccessToken, timeoutMs = 5e3) {
	if (!channelAccessToken?.trim()) return {
		ok: false,
		error: "Channel access token not configured"
	};
	const client = new MessagingApiClient({ channelAccessToken: channelAccessToken.trim() });
	try {
		const profile = await withTimeout(client.getBotInfo(), timeoutMs);
		return {
			ok: true,
			bot: {
				displayName: profile.displayName,
				userId: profile.userId,
				basicId: profile.basicId,
				pictureUrl: profile.pictureUrl
			}
		};
	} catch (err) {
		return {
			ok: false,
			error: formatErrorMessage(err)
		};
	}
}
//#endregion
export { probeLineBot as t };
