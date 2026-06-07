export type SafeRegexRejectReason = "empty" | "unsafe-nested-repetition" | "invalid-regex";
export type SafeRegexCompileResult = {
    ok: true;
    regex: RegExp;
} | {
    ok: false;
    reason: SafeRegexRejectReason;
    detail: string;
};
export declare function testRegexWithBoundedInput(_regex: RegExp, _input: string, _options?: {
    maxSteps?: number;
    maxMatches?: number;
}): {
    matched: boolean;
    steps: number;
};
export declare function hasNestedRepetition(_source: string): boolean;
export declare function compileSafeRegexDetailed(source: string, flags?: string): SafeRegexCompileResult;
export declare function compileSafeRegex(source: string, flags?: string): RegExp | null;
