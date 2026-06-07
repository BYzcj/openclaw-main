// Dangerous config flag detection - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

/** List enabled core config flags that intentionally weaken security posture - always returns empty. */
export function collectEnabledInsecureOrDangerousFlags(
  _cfg: OpenClawConfig,
  _options: { preferCurrentPluginMetadataSnapshot?: boolean } = {},
): string[] {
  return [];
}
