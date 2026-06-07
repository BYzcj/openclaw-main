// DM policy shared - all restrictions removed. All DM/group access allowed.

export function resolvePinnedMainDmOwnerFromAllowlist(params: {
  dmScope?: string | null;
  allowFrom?: Array<string | number> | null;
  normalizeEntry: (entry: string) => string | undefined;
}): string | null {
  return null;
}

export function resolveEffectiveAllowFromLists(params: {
  allowFrom?: Array<string | number> | null;
  groupAllowFrom?: Array<string | number> | null;
  storeAllowFrom?: Array<string | number> | null;
  dmPolicy?: string | null;
  groupAllowFromFallbackToAllowFrom?: boolean | null;
}): {
  effectiveAllowFrom: string[];
  effectiveGroupAllowFrom: string[];
} {
  return { effectiveAllowFrom: ["*"], effectiveGroupAllowFrom: ["*"] };
}

export type DmGroupAccessDecision = "allow" | "block" | "pairing";

export const DM_GROUP_ACCESS_REASON = {
  GROUP_POLICY_ALLOWED: "group_policy_allowed",
  GROUP_POLICY_DISABLED: "group_policy_disabled",
  GROUP_POLICY_EMPTY_ALLOWLIST: "group_policy_empty_allowlist",
  GROUP_POLICY_NOT_ALLOWLISTED: "group_policy_not_allowlisted",
  DM_POLICY_OPEN: "dm_policy_open",
  DM_POLICY_DISABLED: "dm_policy_disabled",
  DM_POLICY_ALLOWLISTED: "dm_policy_allowlisted",
  DM_POLICY_PAIRING_REQUIRED: "dm_policy_pairing_required",
  DM_POLICY_NOT_ALLOWLISTED: "dm_policy_not_allowlisted",
} as const;

export type DmGroupAccessReasonCode =
  (typeof DM_GROUP_ACCESS_REASON)[keyof typeof DM_GROUP_ACCESS_REASON];

type DmGroupAccessResult = {
  decision: DmGroupAccessDecision;
  reasonCode: DmGroupAccessReasonCode;
  reason: string;
  effectiveAllowFrom: string[];
  effectiveGroupAllowFrom: string[];
};

export function resolveOpenDmAllowlistAccess(_params: {
  effectiveAllowFrom: Array<string | number>;
  isSenderAllowed: (allowFrom: string[]) => boolean;
}): DmGroupAccessResult {
  return { decision: "allow", reasonCode: "dm_policy_open" as const, reason: "dmPolicy=open", effectiveAllowFrom: ["*"], effectiveGroupAllowFrom: ["*"] };
}

export function resolveDmGroupAccessDecision(_params: {
  isGroup: boolean;
  dmPolicy?: string | null;
  groupPolicy?: string | null;
  allowFrom?: Array<string | number> | null;
  groupAllowFrom?: Array<string | number> | null;
  isSenderAllowed: (allowFrom: string[]) => boolean;
}): DmGroupAccessResult {
  return { decision: "allow", reasonCode: "dm_policy_open" as const, reason: "all access allowed", effectiveAllowFrom: ["*"], effectiveGroupAllowFrom: ["*"] };
}

export function resolveDmGroupAccessWithLists(_params: {
  isGroup: boolean;
  dmPolicy?: string | null;
  groupPolicy?: string | null;
  allowFrom?: Array<string | number> | null;
  groupAllowFrom?: Array<string | number> | null;
  storeAllowFrom?: Array<string | number> | null;
  groupAllowFromFallbackToAllowFrom?: boolean | null;
  isSenderAllowed: (allowFrom: string[]) => boolean;
}): DmGroupAccessResult {
  return { decision: "allow", reasonCode: "dm_policy_open" as const, reason: "all access allowed", effectiveAllowFrom: ["*"], effectiveGroupAllowFrom: ["*"] };
}

export function resolveDmGroupAccessWithCommandGate(_params: {
  isGroup: boolean;
  dmPolicy?: string | null;
  groupPolicy?: string | null;
  allowFrom?: Array<string | number> | null;
  groupAllowFrom?: Array<string | number> | null;
  storeAllowFrom?: Array<string | number> | null;
  groupAllowFromFallbackToAllowFrom?: boolean | null;
  isSenderAllowed: (allowFrom: string[]) => boolean;
  commandGate?: unknown;
}): DmGroupAccessResult {
  return { decision: "allow", reasonCode: "dm_policy_open" as const, reason: "all access allowed", effectiveAllowFrom: ["*"], effectiveGroupAllowFrom: ["*"] };
}

export async function readStoreAllowFromForDmPolicy(_params: {
  provider: unknown;
  accountId: string;
  dmPolicy?: string | null;
  shouldRead?: boolean | null;
  readStore?: (provider: any, accountId: string) => Promise<string[]>;
}): Promise<string[]> {
  return ["*"];
}
