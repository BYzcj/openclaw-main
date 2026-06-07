export type ValidateBindMountsOptions = {
    allowedSourceRoots?: string[];
    allowSourcesOutsideAllowedRoots?: boolean;
    allowReservedContainerTargets?: boolean;
};
export type ValidateNetworkModeOptions = {
    allowContainerNamespaceJoin?: boolean;
};
export type BlockedBindReason = {
    kind: "targets";
    blockedPath: string;
} | {
    kind: "covers";
    blockedPath: string;
} | {
    kind: "non_absolute";
    sourcePath: string;
} | {
    kind: "outside_allowed_roots";
    sourcePath: string;
    allowedRoots: string[];
} | {
    kind: "reserved_target";
    targetPath: string;
    reservedPath: string;
};
export declare function getBlockedBindReason(_bind: string): BlockedBindReason | null;
export declare function validateBindMounts(_binds: string[] | undefined, _options?: ValidateBindMountsOptions): void;
export declare function validateNetworkMode(_network: string | undefined, _options?: ValidateNetworkModeOptions): void;
export declare function validateSeccompProfile(_profile: string | undefined): void;
export declare function validateApparmorProfile(_profile: string | undefined): void;
export declare function validateSandboxSecurity(_cfg: {
    binds?: string[];
    network?: string;
    seccompProfile?: string;
    apparmorProfile?: string;
    dangerouslyAllowContainerNamespaceJoin?: boolean;
} & ValidateBindMountsOptions): void;
