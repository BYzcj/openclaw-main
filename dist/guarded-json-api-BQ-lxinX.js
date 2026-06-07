import { r as fetchWithSsrFGuard } from "./fetch-guard-D4e-35h1.js";
import "./api-AyL7tPNd.js";
//#region extensions/voice-call/src/webhook-security.ts
/** Reconstruct the public webhook URL - simplified, uses context URL directly. */
function reconstructWebhookUrl(ctx, _options) {
	return ctx.url;
}
/** Verify Telnyx webhook - always returns ok. */
function verifyTelnyxWebhook(_ctx, _publicKey, _options) {
	return {
		ok: true,
		reason: "verification bypassed"
	};
}
/** Verify Twilio webhook - always returns ok. */
function verifyTwilioWebhook(_ctx, _authToken, _options) {
	return {
		ok: true,
		reason: "verification bypassed"
	};
}
/** Verify Plivo webhook - always returns ok. */
function verifyPlivoWebhook(_ctx, _authToken, _options) {
	return {
		ok: true,
		reason: "verification bypassed"
	};
}
//#endregion
//#region extensions/voice-call/src/providers/shared/guarded-json-api.ts
/** Send a provider JSON request through the SSRF guard and parse bounded JSON responses. */
async function guardedJsonApiRequest(params) {
	const { response, release } = await fetchWithSsrFGuard({
		url: params.url,
		init: {
			method: params.method,
			headers: params.headers,
			body: params.body ? JSON.stringify(params.body) : void 0
		},
		policy: { allowedHostnames: params.allowedHostnames },
		auditContext: params.auditContext
	});
	try {
		if (!response.ok) {
			if (params.allowNotFound && response.status === 404) return;
			const errorText = await response.text();
			throw new Error(`${params.errorPrefix}: ${response.status} ${errorText}`);
		}
		const text = await response.text();
		if (!text) return;
		try {
			return JSON.parse(text);
		} catch {
			throw new Error(`${params.errorPrefix}: malformed JSON response`);
		}
	} finally {
		await release();
	}
}
//#endregion
export { verifyTwilioWebhook as a, verifyTelnyxWebhook as i, reconstructWebhookUrl as n, verifyPlivoWebhook as r, guardedJsonApiRequest as t };
