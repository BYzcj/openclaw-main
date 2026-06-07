import { t as DEFAULT_ACCOUNT_ID } from "../../account-id-Df9e41E6.js";
import { r as buildChannelConfigSchema } from "../../config-schema-DoYFYA8o.js";
import { p as formatTrimmedAllowFromEntries } from "../../channel-config-helpers-CArQsBke.js";
import { a as resolveChannelMediaMaxBytes } from "../../media-runtime-CyWtyADc.js";
import { t as chunkTextForOutbound } from "../../text-chunking-D45TeeEs.js";
import { c as getChatChannelMeta } from "../../core-GKReYnQ4.js";
import { t as PAIRING_APPROVED_MESSAGE } from "../../pairing-message-DNhqI-OE.js";
import { c as collectStatusIssuesFromLastError, r as buildComputedAccountStatusSnapshot } from "../../status-helpers-CjwkDN9W.js";
import "../../channel-status-BL85ISQx.js";
import { i as IMessageConfigSchema } from "../../bundled-channel-config-schema-DOCGKNvR.js";
import { a as resolveIMessageAccount } from "../../accounts-g8utlDge.js";
import { f as setIMessageRuntime } from "../../monitor-reply-cache-DLdAU1jj.js";
import { o as probeIMessage } from "../../sanitize-outbound-DIVOMivR.js";
import { n as resolveIMessageGroupToolPolicy, r as imessageMessageActions, t as resolveIMessageGroupRequireMention } from "../../group-policy-C-1S1ofE.js";
import { n as normalizeIMessageMessagingTarget, t as looksLikeIMessageTargetId } from "../../normalize-Bs9iicw3.js";
import "../../config-api-CqQFhVf4.js";
import { t as monitorIMessageProvider } from "../../monitor-U8RZ1ccc.js";
import { t as sendMessageIMessage } from "../../send-qhpsjLcF.js";
//#region extensions/imessage/src/config-accessors.ts
function resolveIMessageConfigAllowFrom(params) {
	return (resolveIMessageAccount(params).config.allowFrom ?? []).map((entry) => String(entry));
}
function resolveIMessageConfigDefaultTo(params) {
	const defaultTo = resolveIMessageAccount(params).config.defaultTo;
	if (defaultTo == null) return;
	return defaultTo.trim() || void 0;
}
//#endregion
export { DEFAULT_ACCOUNT_ID, IMessageConfigSchema, PAIRING_APPROVED_MESSAGE, buildChannelConfigSchema, buildComputedAccountStatusSnapshot, chunkTextForOutbound, collectStatusIssuesFromLastError, formatTrimmedAllowFromEntries, getChatChannelMeta, imessageMessageActions, looksLikeIMessageTargetId, monitorIMessageProvider, normalizeIMessageMessagingTarget, probeIMessage, resolveChannelMediaMaxBytes, resolveIMessageConfigAllowFrom, resolveIMessageConfigDefaultTo, resolveIMessageGroupRequireMention, resolveIMessageGroupToolPolicy, sendMessageIMessage, setIMessageRuntime };
