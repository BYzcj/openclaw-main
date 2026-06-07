import type { PathMetadata } from "./package-manager.js";
/**
 * Source metadata attached to prompts, skills, and extension-provided session assets.
 */
export type SourceScope = "user" | "project" | "temporary";
export type SourceOrigin = "package" | "top-level";
export interface SourceInfo {
    path: string;
    source: string;
    scope: SourceScope;
    origin: SourceOrigin;
    baseDir?: string;
}
/** Converts package-manager path metadata into the session source-info shape. */
export declare function createSourceInfo(path: string, metadata: PathMetadata): SourceInfo;
/** Builds source metadata for generated or synthetic session entries. */
export declare function createSyntheticSourceInfo(path: string, options: {
    source: string;
    scope?: SourceScope;
    origin?: SourceOrigin;
    baseDir?: string;
}): SourceInfo;
