import { findFenceSpanAt, isSafeFenceBreak, parseFenceSpans, scanFenceSpans } from "./fences.mjs";
import { buildCodeSpanIndex, createInlineCodeState } from "./code-spans.mjs";
import { parseFrontmatterBlock } from "./frontmatter.mjs";
import { i as sliceMarkdownIR, n as markdownToIR, r as markdownToIRWithMeta, t as chunkMarkdownIR } from "./ir-C3aEyOz1.mjs";
import { renderMarkdownIRChunksWithinLimit } from "./render-aware-chunking.mjs";
import { renderMarkdownWithMarkers } from "./render.mjs";
import { convertMarkdownTables } from "./tables.mjs";
import "./types.mjs";
export { buildCodeSpanIndex, chunkMarkdownIR, convertMarkdownTables, createInlineCodeState, findFenceSpanAt, isSafeFenceBreak, markdownToIR, markdownToIRWithMeta, parseFenceSpans, parseFrontmatterBlock, renderMarkdownIRChunksWithinLimit, renderMarkdownWithMarkers, scanFenceSpans, sliceMarkdownIR };
