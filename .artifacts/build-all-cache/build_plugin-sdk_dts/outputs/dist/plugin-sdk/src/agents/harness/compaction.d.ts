import type { CompactEmbeddedAgentSessionParams } from "../embedded-agent-runner/compact.types.js";
import type { EmbeddedAgentCompactResult } from "../embedded-agent-runner/types.js";
/** Runs harness-provided compaction when the selected runtime supports it. */
export declare function maybeCompactAgentHarnessSession(params: CompactEmbeddedAgentSessionParams): Promise<EmbeddedAgentCompactResult | undefined>;
