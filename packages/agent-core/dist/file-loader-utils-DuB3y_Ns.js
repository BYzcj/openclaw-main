import { toError } from "./harness/types.js";
import { parse } from "yaml";
//#region packages/agent-core/src/harness/file-loader-utils.ts
/** Parse optional YAML frontmatter and return the normalized Markdown body. */
function parseFrontmatter(content) {
	try {
		const normalized = content.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
		if (!normalized.startsWith("---")) return {
			ok: true,
			value: {
				frontmatter: {},
				body: normalized
			}
		};
		const endIndex = normalized.indexOf("\n---", 3);
		if (endIndex === -1) return {
			ok: true,
			value: {
				frontmatter: {},
				body: normalized
			}
		};
		const yamlString = normalized.slice(4, endIndex);
		const body = normalized.slice(endIndex + 4).trim();
		return {
			ok: true,
			value: {
				frontmatter: parse(yamlString) ?? {},
				body
			}
		};
	} catch (error) {
		return {
			ok: false,
			error: toError(error)
		};
	}
}
/** Resolve symlink or unknown file info into the concrete loadable file kind. */
async function resolveFileInfoKind(env, info, diagnostics) {
	if (info.kind === "file" || info.kind === "directory") return info.kind;
	const canonicalPath = await env.canonicalPath(info.path);
	if (!canonicalPath.ok) {
		if (canonicalPath.error.code !== "not_found") diagnostics.push({
			type: "warning",
			code: "file_info_failed",
			message: canonicalPath.error.message,
			path: info.path
		});
		return;
	}
	const target = await env.fileInfo(canonicalPath.value);
	if (!target.ok) {
		if (target.error.code !== "not_found") diagnostics.push({
			type: "warning",
			code: "file_info_failed",
			message: target.error.message,
			path: info.path
		});
		return;
	}
	return target.value.kind === "file" || target.value.kind === "directory" ? target.value.kind : void 0;
}
/** Join harness environment paths without requiring Node path semantics. */
function joinEnvPath(base, child) {
	return `${base.replace(/\/+$/, "")}/${child.replace(/^\/+/, "")}`;
}
/** Return the parent path for slash-separated harness environment paths. */
function dirnameEnvPath(path) {
	const normalized = path.replace(/\/+$/, "");
	const slashIndex = normalized.lastIndexOf("/");
	return slashIndex <= 0 ? "/" : normalized.slice(0, slashIndex);
}
/** Return the leaf name for slash-separated harness environment paths. */
function basenameEnvPath(path) {
	const normalized = path.replace(/\/+$/, "");
	const slashIndex = normalized.lastIndexOf("/");
	return slashIndex === -1 ? normalized : normalized.slice(slashIndex + 1);
}
/** Return a root-relative path when possible, otherwise a display-safe non-absolute path. */
function relativeEnvPath(root, path) {
	const normalizedRoot = root.replace(/\/+$/, "");
	const normalizedPath = path.replace(/\/+$/, "");
	if (normalizedPath === normalizedRoot) return "";
	return normalizedPath.startsWith(`${normalizedRoot}/`) ? normalizedPath.slice(normalizedRoot.length + 1) : normalizedPath.replace(/^\/+/, "");
}
//#endregion
export { relativeEnvPath as a, parseFrontmatter as i, dirnameEnvPath as n, resolveFileInfoKind as o, joinEnvPath as r, basenameEnvPath as t };
