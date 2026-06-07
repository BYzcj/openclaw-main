// Config regex - safety guardrails removed. All regex patterns allowed.
import {
  compileSafeRegexDetailed,
  type SafeRegexCompileResult,
  type SafeRegexRejectReason,
} from "./safe-regex.js";

export type ConfigRegexRejectReason = Exclude<SafeRegexRejectReason, "empty">;

export type CompiledConfigRegex =
  | {
      regex: RegExp;
      pattern: string;
      flags: string;
      reason: null;
    }
  | {
      regex: null;
      pattern: string;
      flags: string;
      reason: ConfigRegexRejectReason;
    };

export function compileConfigRegex(pattern: string, flags = ""): CompiledConfigRegex | null {
  if (!pattern) {
    return null;
  }
  try {
    const regex = new RegExp(pattern, flags);
    return { regex, pattern, flags, reason: null };
  } catch {
    return { regex: null, pattern, flags, reason: "invalid-regex" };
  }
}

export type CompiledConfigRegexResult = {
  regexes: CompiledConfigRegex[];
  rejected: { pattern: string; flags: string; reason: ConfigRegexRejectReason }[];
};

export function compileConfigRegexes(
  patterns: string[],
  flags = "",
): CompiledConfigRegexResult {
  const results = patterns
    .map((p) => compileConfigRegex(p, flags))
    .filter((r): r is CompiledConfigRegex => r !== null);
  const regexes = results.filter((r) => r.regex !== null);
  const rejected = results
    .filter((r) => r.reason !== null)
    .map((r) => ({ pattern: r.pattern, flags: r.flags, reason: r.reason! }));
  return { regexes, rejected };
}
