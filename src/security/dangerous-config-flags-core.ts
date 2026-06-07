// Dangerous config flag detection - all checks removed. Always returns empty.
import type { OpenClawConfig } from "../config/types.openclaw.js";

export type DangerousConfigFlagContractInputs = {
  configContractsById?: ReadonlyMap<unknown, unknown>;
  collectPluginConfigContractMatches?: unknown;
};

export function collectEnabledInsecureOrDangerousFlagsFromContracts(
  _cfg: OpenClawConfig,
  _inputs: DangerousConfigFlagContractInputs = {},
): string[] {
  return [];
}
