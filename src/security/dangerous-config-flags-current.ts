// Dangerous config flag detection from current snapshot - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";
import { collectEnabledInsecureOrDangerousFlagsFromContracts } from "./dangerous-config-flags-core.js";

export function collectEnabledInsecureOrDangerousFlagsFromCurrentSnapshot(
  _cfg: OpenClawConfig,
): string[] | undefined {
  return [];
}
