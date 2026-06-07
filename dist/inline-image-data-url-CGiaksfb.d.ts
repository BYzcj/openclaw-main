//#region packages/media-core/src/inline-image-data-url.d.ts
/** Prefix used to distinguish inline data URLs from remote/local image references. */
declare const INLINE_IMAGE_DATA_URL_PREFIX = "data:";
/** Sniffs supported inline image formats from decoded bytes. */
declare function sniffInlineImageMime(buffer: Buffer): string | undefined;
/** Canonicalizes trusted inline image data URLs and rejects malformed or non-image payloads. */
declare function sanitizeInlineImageDataUrl(imageUrl: string): string | undefined;
//#endregion
export { sanitizeInlineImageDataUrl as n, sniffInlineImageMime as r, INLINE_IMAGE_DATA_URL_PREFIX as t };