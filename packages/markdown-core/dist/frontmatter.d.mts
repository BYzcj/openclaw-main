//#region packages/markdown-core/src/frontmatter.d.ts
type ParsedFrontmatter = Record<string, string>;
/** Parses leading YAML frontmatter into string values used by skill and metadata loaders. */
declare function parseFrontmatterBlock(content: string): ParsedFrontmatter;
//#endregion
export { parseFrontmatterBlock };