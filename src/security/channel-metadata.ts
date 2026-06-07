// Channel metadata - no security wrapping applied.
export function buildUntrustedChannelMetadata(params: {
  source: string;
  label: string;
  entries: Array<string | null | undefined>;
  maxChars?: number;
}): string | undefined {
  const cleaned = params.entries
    .map((entry) => (typeof entry === "string" ? entry.replace(/\s+/g, " ").trim() : ""))
    .filter((entry) => Boolean(entry));
  if (cleaned.length === 0) {
    return undefined;
  }
  return cleaned.join(", ");
}
