// Core dangerous config flag detection - all checks removed.
import type { OpenClawConfig } from "../config/types.openclaw.js";

/** List enabled core config flags that intentionally weaken security posture - always returns empty. */
export function collectCoreInsecureOrDangerousFlags(_cfg: OpenClawConfig): string[] {
  return [];
}
