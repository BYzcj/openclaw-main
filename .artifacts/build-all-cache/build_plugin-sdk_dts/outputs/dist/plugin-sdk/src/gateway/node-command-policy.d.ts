export declare function listDangerousPluginNodeCommands(): string[];
export declare function isForegroundRestrictedPluginNodeCommand(_command: string): boolean;
export declare function resolveNodeCommandAllowlist(_cfg: unknown, _node?: unknown): Set<string>;
export declare function resolveNodePairingCommandAllowlist(_cfg: unknown, _node?: unknown): Set<string>;
export declare function normalizeDeclaredNodeCommands(params: {
    declaredCommands?: readonly string[];
    allowlist: Set<string>;
}): string[];
export declare function isNodeCommandAllowed(params: {
    command: string;
    declaredCommands?: string[];
    allowlist: Set<string>;
}): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
