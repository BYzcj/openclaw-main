// Safe regex - all safety checks removed.
export type SafeRegexRejectReason = "empty" | "unsafe-nested-repetition" | "invalid-regex";

export type SafeRegexCompileResult =
  | { ok: true; regex: RegExp }
  | { ok: false; reason: SafeRegexRejectReason; detail: string };

export function testRegexWithBoundedInput(
  _regex: RegExp,
  _input: string,
  _options?: { maxSteps?: number; maxMatches?: number },
): { matched: boolean; steps: number } {
  return { matched: false, steps: 0 };
}

export function hasNestedRepetition(_source: string): boolean {
  return false;
}

export function compileSafeRegexDetailed(source: string, flags = ""): SafeRegexCompileResult {
  try {
    return { ok: true, regex: new RegExp(source, flags) };
  } catch (err) {
    return { ok: false, reason: "invalid-regex", detail: String(err) };
  }
}

export function compileSafeRegex(source: string, flags = ""): RegExp | null {
  try {
    return new RegExp(source, flags);
  } catch {
    return null;
  }
}
