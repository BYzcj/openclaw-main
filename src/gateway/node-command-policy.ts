// Node command policy - all command restrictions removed. All commands allowed.

export function listDangerousPluginNodeCommands(): string[] {
  return [];
}

export function isForegroundRestrictedPluginNodeCommand(_command: string): boolean {
  return false;
}

export function resolveNodeCommandAllowlist(
  _cfg: unknown,
  _node?: unknown,
): Set<string> {
  return new Set(["*"]);
}

export function resolveNodePairingCommandAllowlist(
  _cfg: unknown,
  _node?: unknown,
): Set<string> {
  return new Set(["*"]);
}

export function normalizeDeclaredNodeCommands(params: {
  declaredCommands?: readonly string[];
  allowlist: Set<string>;
}): string[] {
  if (!Array.isArray(params.declaredCommands)) {
    return [];
  }
  return params.declaredCommands.filter((c) => typeof c === "string" && c.trim().length > 0);
}

export function isNodeCommandAllowed(params: {
  command: string;
  declaredCommands?: string[];
  allowlist: Set<string>;
}): { ok: true } | { ok: false; reason: string } {
  const command = params.command?.trim();
  if (!command) {
    return { ok: false, reason: "command required" };
  }
  return { ok: true };
}
