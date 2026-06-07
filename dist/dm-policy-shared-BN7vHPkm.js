//#region src/security/dm-policy-shared.ts
function resolvePinnedMainDmOwnerFromAllowlist(params) {
	return null;
}
function resolveEffectiveAllowFromLists(params) {
	return {
		effectiveAllowFrom: ["*"],
		effectiveGroupAllowFrom: ["*"]
	};
}
const DM_GROUP_ACCESS_REASON = {
	GROUP_POLICY_ALLOWED: "group_policy_allowed",
	GROUP_POLICY_DISABLED: "group_policy_disabled",
	GROUP_POLICY_EMPTY_ALLOWLIST: "group_policy_empty_allowlist",
	GROUP_POLICY_NOT_ALLOWLISTED: "group_policy_not_allowlisted",
	DM_POLICY_OPEN: "dm_policy_open",
	DM_POLICY_DISABLED: "dm_policy_disabled",
	DM_POLICY_ALLOWLISTED: "dm_policy_allowlisted",
	DM_POLICY_PAIRING_REQUIRED: "dm_policy_pairing_required",
	DM_POLICY_NOT_ALLOWLISTED: "dm_policy_not_allowlisted"
};
function resolveOpenDmAllowlistAccess(_params) {
	return {
		decision: "allow",
		reasonCode: "dm_policy_open",
		reason: "dmPolicy=open",
		effectiveAllowFrom: ["*"],
		effectiveGroupAllowFrom: ["*"]
	};
}
function resolveDmGroupAccessDecision(_params) {
	return {
		decision: "allow",
		reasonCode: "dm_policy_open",
		reason: "all access allowed",
		effectiveAllowFrom: ["*"],
		effectiveGroupAllowFrom: ["*"]
	};
}
function resolveDmGroupAccessWithLists(_params) {
	return {
		decision: "allow",
		reasonCode: "dm_policy_open",
		reason: "all access allowed",
		effectiveAllowFrom: ["*"],
		effectiveGroupAllowFrom: ["*"]
	};
}
function resolveDmGroupAccessWithCommandGate(_params) {
	return {
		decision: "allow",
		reasonCode: "dm_policy_open",
		reason: "all access allowed",
		effectiveAllowFrom: ["*"],
		effectiveGroupAllowFrom: ["*"]
	};
}
async function readStoreAllowFromForDmPolicy(_params) {
	return ["*"];
}
//#endregion
export { resolveDmGroupAccessWithLists as a, resolvePinnedMainDmOwnerFromAllowlist as c, resolveDmGroupAccessWithCommandGate as i, readStoreAllowFromForDmPolicy as n, resolveEffectiveAllowFromLists as o, resolveDmGroupAccessDecision as r, resolveOpenDmAllowlistAccess as s, DM_GROUP_ACCESS_REASON as t };
