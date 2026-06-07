import { i as parseFrontmatter, o as resolveFileInfoKind, t as basenameEnvPath } from "./file-loader-utils-DuB3y_Ns.js";
//#region packages/agent-core/src/harness/prompt-template-arguments.ts
/** Parse an argument string using simple shell-style single and double quotes. */
function parseCommandArgs(argsString) {
	const args = [];
	let current = "";
	let inQuote = null;
	for (const char of argsString) if (inQuote) if (char === inQuote) inQuote = null;
	else current += char;
	else if (char === "\"" || char === "'") inQuote = char;
	else if (/\s/.test(char)) {
		if (current) {
			args.push(current);
			current = "";
		}
	} else current += char;
	if (current) args.push(current);
	return args;
}
function parseSafeNonNegativeInteger(raw) {
	const parsed = Number(raw);
	return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : void 0;
}
/**
* Substitute prompt template placeholders (`$1`, `$@`, `$ARGUMENTS`, `${@:N}`, `${@:N:L}`) with command arguments.
*
* Unsafe integer placeholders resolve to empty text instead of throwing, so malformed templates cannot abort prompt
* loading or invocation.
*/
function substituteArgs(content, args) {
	let result = content;
	result = result.replace(/\$(\d+)/g, (_, num) => {
		const parsed = parseSafeNonNegativeInteger(num);
		if (parsed === void 0 || parsed <= 0) return "";
		return args[parsed - 1] ?? "";
	});
	result = result.replace(/\$\{@:(\d+)(?::(\d+))?\}/g, (_, startStr, lengthStr) => {
		const parsedStart = parseSafeNonNegativeInteger(startStr);
		if (parsedStart === void 0) return "";
		let start = parsedStart - 1;
		if (start < 0) start = 0;
		if (lengthStr) {
			const length = parseSafeNonNegativeInteger(lengthStr);
			if (length === void 0) return "";
			return args.slice(start, start + length).join(" ");
		}
		return args.slice(start).join(" ");
	});
	const allArgs = args.join(" ");
	result = result.replace(/\$ARGUMENTS/g, allArgs);
	result = result.replace(/\$@/g, allArgs);
	return result;
}
//#endregion
//#region packages/agent-core/src/harness/prompt-templates.ts
/**
* Load prompt templates from one or more paths.
*
* Directory inputs load direct `.md` children non-recursively. File inputs load explicit `.md` files. Missing paths and
* non-markdown files are skipped. Read and parse failures are returned as diagnostics.
*/
async function loadPromptTemplates(env, paths) {
	const promptTemplates = [];
	const diagnostics = [];
	for (const path of Array.isArray(paths) ? paths : [paths]) {
		const infoResult = await env.fileInfo(path);
		if (!infoResult.ok) {
			if (infoResult.error.code !== "not_found") diagnostics.push({
				type: "warning",
				code: "file_info_failed",
				message: infoResult.error.message,
				path
			});
			continue;
		}
		const info = infoResult.value;
		const kind = await resolveFileInfoKind(env, info, diagnostics);
		if (kind === "directory") {
			const result = await loadTemplatesFromDir(env, info.path);
			promptTemplates.push(...result.promptTemplates);
			diagnostics.push(...result.diagnostics);
		} else if (kind === "file" && info.name.endsWith(".md")) {
			const result = await loadTemplateFromFile(env, info.path);
			if (result.promptTemplate) promptTemplates.push(result.promptTemplate);
			diagnostics.push(...result.diagnostics);
		}
	}
	return {
		promptTemplates,
		diagnostics
	};
}
/**
* Load prompt templates from source-tagged paths.
*
* Source values are preserved exactly and attached to every loaded prompt template and diagnostic. The agent package does
* not interpret source values; applications define their own provenance shape.
*/
async function loadSourcedPromptTemplates(env, inputs, mapPromptTemplate) {
	const promptTemplates = [];
	const diagnostics = [];
	for (const input of inputs) {
		const result = await loadPromptTemplates(env, input.path);
		for (const promptTemplate of result.promptTemplates) promptTemplates.push({
			promptTemplate: mapPromptTemplate ? mapPromptTemplate(promptTemplate, input.source) : promptTemplate,
			source: input.source
		});
		for (const diagnostic of result.diagnostics) diagnostics.push({
			...diagnostic,
			source: input.source
		});
	}
	return {
		promptTemplates,
		diagnostics
	};
}
async function loadTemplatesFromDir(env, dir) {
	const promptTemplates = [];
	const diagnostics = [];
	const entriesResult = await env.listDir(dir);
	if (!entriesResult.ok) {
		diagnostics.push({
			type: "warning",
			code: "list_failed",
			message: entriesResult.error.message,
			path: dir
		});
		return {
			promptTemplates,
			diagnostics
		};
	}
	const entries = entriesResult.value;
	for (const entry of entries.toSorted((a, b) => a.name.localeCompare(b.name))) {
		if (await resolveFileInfoKind(env, entry, diagnostics) !== "file" || !entry.name.endsWith(".md")) continue;
		const result = await loadTemplateFromFile(env, entry.path);
		if (result.promptTemplate) promptTemplates.push(result.promptTemplate);
		diagnostics.push(...result.diagnostics);
	}
	return {
		promptTemplates,
		diagnostics
	};
}
async function loadTemplateFromFile(env, filePath) {
	const diagnostics = [];
	const rawContent = await env.readTextFile(filePath);
	if (!rawContent.ok) {
		diagnostics.push({
			type: "warning",
			code: "read_failed",
			message: rawContent.error.message,
			path: filePath
		});
		return {
			promptTemplate: null,
			diagnostics
		};
	}
	const parsed = parseFrontmatter(rawContent.value);
	if (!parsed.ok) {
		diagnostics.push({
			type: "warning",
			code: "parse_failed",
			message: parsed.error.message,
			path: filePath
		});
		return {
			promptTemplate: null,
			diagnostics
		};
	}
	const { frontmatter, body } = parsed.value;
	const firstLine = body.split("\n").find((line) => line.trim());
	let description = typeof frontmatter.description === "string" ? frontmatter.description : "";
	if (!description && firstLine) {
		description = firstLine.slice(0, 60);
		if (firstLine.length > 60) description += "...";
	}
	return {
		promptTemplate: {
			name: basenameEnvPath(filePath).replace(/\.md$/i, ""),
			description,
			content: body
		},
		diagnostics
	};
}
/** Format a prompt template invocation with positional arguments. */
function formatPromptTemplateInvocation(template, args = []) {
	return substituteArgs(template.content, args);
}
//#endregion
export { substituteArgs as a, parseCommandArgs as i, loadPromptTemplates as n, loadSourcedPromptTemplates as r, formatPromptTemplateInvocation as t };
