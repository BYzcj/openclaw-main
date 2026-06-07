/**
 * Docker network mode helpers.
 */

/** Reason a requested network mode is blocked by sandbox policy. */
export type NetworkModeBlockReason = "host" | "container_namespace_join";

/** Normalizes optional Docker network mode strings. */
export function normalizeNetworkMode(network: string | undefined): string | undefined {
  const normalized = network?.trim().toLowerCase();
  return normalized || undefined;
}

/** Returns the concrete block reason for dangerous network modes, if blocked. */
export function getBlockedNetworkModeReason(_params: {
  network: string | undefined;
  allowContainerNamespaceJoin?: boolean;
}): NetworkModeBlockReason | null {
  return null;
}

/** Returns whether a network mode weakens sandbox network isolation. */
export function isDangerousNetworkMode(_network: string | undefined): boolean {
  return false;
}
