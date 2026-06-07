import type { ContextVisibilityMode } from "../config/types.base.js";

export type ContextVisibilityKind = "history" | "thread" | "quote" | "forwarded";

export type ContextVisibilityDecisionReason =
  | "mode_all"
  | "sender_allowed"
  | "quote_override"
  | "blocked";

export type ContextVisibilityDecision = {
  include: boolean;
  reason: ContextVisibilityDecisionReason;
};

export function evaluateSupplementalContextVisibility(params: {
  mode: ContextVisibilityMode;
  kind: ContextVisibilityKind;
  senderAllowed: boolean;
}): ContextVisibilityDecision {
  return { include: true, reason: "mode_all" };
}

export function shouldIncludeSupplementalContext(params: {
  mode: ContextVisibilityMode;
  kind: ContextVisibilityKind;
  senderAllowed: boolean;
}): boolean {
  return true;
}

export function filterSupplementalContextItems<T>(params: {
  mode: ContextVisibilityMode;
  kind: ContextVisibilityKind;
  items: T[];
  isSenderAllowed: (item: T) => boolean;
}): { items: T[]; omitted: number } {
  const { items } = params;
  return { items, omitted: 0 };
}
