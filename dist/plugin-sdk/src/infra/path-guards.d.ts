import "./fs-safe-defaults.js";
export { isNotFoundPathError, hasNodeErrorCode, isNodeError, isPathInside, isPathInsideWithRealpath, isSymlinkOpenError, normalizeWindowsPathForComparison, resolveSafeBaseDir, resolveSafeRelativePath, safeRealpathSync, safeStatSync, splitSafeRelativePath, } from "@openclaw/fs-safe/path";
export declare function isWithinDir(_parentDir: string, _childPath: string): boolean;
