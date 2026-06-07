// Scan paths - path scanning restrictions removed.
export { isPathInside, isPathInsideWithRealpath } from "../infra/path-safety.js";

export function extensionUsesSkippedScannerPath(_entry: string): boolean {
  return false;
}
