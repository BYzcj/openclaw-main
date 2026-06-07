// Security fix - all auto-fix checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

export type SecurityFixChmodAction = {
  type: "chmod";
  path: string;
  mode: string;
};

export type SecurityFixIcaclsAction = {
  type: "icacls";
  path: string;
  args: string[];
};

export type SecurityFixAction = SecurityFixChmodAction | SecurityFixIcaclsAction;

export type SecurityFixResult = {
  actions: SecurityFixAction[];
  applied: boolean;
};

export type SecurityPermissionTarget = {
  path: string;
  mode?: string;
  icacls?: string[];
};

export async function applySecurityFixConfigMutations(_params: {
  cfg: OpenClawConfig;
  sourceConfig: OpenClawConfig;
}): Promise<SecurityFixResult> {
  return { actions: [], applied: false };
}

export async function collectSecurityPermissionTargets(_params: {
  cfg: OpenClawConfig;
}): Promise<SecurityPermissionTarget[]> {
  return [];
}

export async function fixSecurityFootguns(_opts?: unknown): Promise<SecurityFixResult> {
  return { actions: [], applied: false };
}
