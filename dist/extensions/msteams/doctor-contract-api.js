import { u as resolveStorePath } from "../../paths-mWY2mpp3.js";
import "../../session-store-runtime-BnVhpnZi.js";
import path from "node:path";
import fs from "node:fs/promises";
import crypto from "node:crypto";
//#region extensions/msteams/doctor-contract-api.ts
const LEARNINGS_NAMESPACE = "feedback-learnings";
const MAX_LEARNING_ENTRIES = 1e4;
function encodeSessionKey(sessionKey) {
	return Buffer.from(sessionKey, "utf8").toString("base64url");
}
function learningStoreKey(storePath, sessionKey) {
	return crypto.createHash("sha256").update(`${storePath}\0${sessionKey}`, "utf8").digest("hex");
}
function decodeSessionKey(fileStem) {
	try {
		const decoded = Buffer.from(fileStem, "base64url").toString("utf8");
		return encodeSessionKey(decoded) === fileStem && decoded.trim() ? decoded : null;
	} catch {
		return null;
	}
}
function resolveLearningSessionKey(fileStem) {
	return decodeSessionKey(fileStem);
}
function legacySanitizeSessionKey(sessionKey) {
	return sessionKey.replace(/[^a-zA-Z0-9_-]/g, "_");
}
async function listKnownSessionKeys(storePath) {
	const candidates = [storePath, path.join(storePath, "sessions.json")];
	for (const candidate of candidates) try {
		const parsed = JSON.parse(await fs.readFile(candidate, "utf8"));
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) continue;
		const sessions = parsed.sessions && typeof parsed.sessions === "object" && !Array.isArray(parsed.sessions) ? parsed.sessions : parsed;
		return Object.keys(sessions).filter((key) => key.trim());
	} catch {}
	return [];
}
function resolveLegacySanitizedSessionKey(fileStem, knownSessionKeys) {
	const matches = knownSessionKeys.filter((sessionKey) => legacySanitizeSessionKey(sessionKey) === fileStem);
	return matches.length === 1 ? matches[0] : null;
}
function listAgentIds(config) {
	const ids = new Set(["main"]);
	for (const agent of config.agents?.list ?? []) if (typeof agent.id === "string" && agent.id.trim()) ids.add(agent.id.trim());
	return [...ids];
}
function listCandidateStorePaths(params) {
	const paths = /* @__PURE__ */ new Set();
	paths.add(resolveStorePath(params.config.session?.store, { env: params.env }));
	for (const agentId of listAgentIds(params.config)) paths.add(resolveStorePath(params.config.session?.store, {
		agentId,
		env: params.env
	}));
	return [...paths];
}
async function fileExists(filePath) {
	try {
		return (await fs.stat(filePath)).isFile();
	} catch {
		return false;
	}
}
async function listLegacyLearningFiles(storePath) {
	let entries;
	try {
		entries = await fs.readdir(storePath, { withFileTypes: true });
	} catch {
		return [];
	}
	const suffix = ".learnings.json";
	const knownSessionKeys = await listKnownSessionKeys(storePath);
	const files = [];
	for (const entry of entries) {
		if (!entry.isFile() || !entry.name.endsWith(suffix)) continue;
		const fileStem = entry.name.slice(0, -15);
		const sessionKey = resolveLearningSessionKey(fileStem) ?? resolveLegacySanitizedSessionKey(fileStem, knownSessionKeys);
		const filePath = path.join(storePath, entry.name);
		try {
			const parsed = JSON.parse(await fs.readFile(filePath, "utf8"));
			if (Array.isArray(parsed)) {
				const learnings = parsed.filter((item) => typeof item === "string");
				if (learnings.length > 0) files.push({
					storePath,
					sessionKey,
					filePath,
					learnings: learnings.slice(-10)
				});
			}
		} catch {}
	}
	return files;
}
async function archiveLegacySource(params) {
	const archivedPath = `${params.filePath}.migrated`;
	if (await fileExists(archivedPath)) {
		params.warnings.push(`Left migrated Microsoft Teams feedback-learning source in place because ${archivedPath} already exists`);
		return;
	}
	try {
		await fs.rename(params.filePath, archivedPath);
		params.changes.push(`Archived Microsoft Teams feedback-learning legacy source -> ${archivedPath}`);
	} catch (err) {
		params.warnings.push(`Failed archiving Microsoft Teams feedback-learning legacy source: ${String(err)}`);
	}
}
function mergeLearnings(legacy, existing) {
	const seen = /* @__PURE__ */ new Set();
	const merged = [];
	for (const learning of [...legacy, ...existing?.learnings ?? []]) {
		if (seen.has(learning)) continue;
		seen.add(learning);
		merged.push(learning);
	}
	return merged.slice(-10);
}
const stateMigrations = [{
	id: "msteams-feedback-learnings-json-to-plugin-state",
	label: "Microsoft Teams feedback learnings",
	async detectLegacyState(params) {
		const files = (await Promise.all(listCandidateStorePaths(params).map((storePath) => listLegacyLearningFiles(storePath)))).flat();
		if (files.length === 0) return null;
		return { preview: [`- Microsoft Teams feedback learnings: ${files.length} ${files.length === 1 ? "file" : "files"} -> plugin state (${LEARNINGS_NAMESPACE})`] };
	},
	async migrateLegacyState(params) {
		const changes = [];
		const warnings = [];
		const files = (await Promise.all(listCandidateStorePaths(params).map((storePath) => listLegacyLearningFiles(storePath)))).flat();
		const store = params.context.openPluginStateKeyedStore({
			namespace: LEARNINGS_NAMESPACE,
			maxEntries: MAX_LEARNING_ENTRIES
		});
		const existingEntries = await store.entries();
		const existingKeys = new Set(existingEntries.map((entry) => entry.key));
		const importableFiles = files.filter((file) => file.sessionKey);
		const missingKeys = new Set(importableFiles.map((file) => learningStoreKey(file.storePath, file.sessionKey ?? "")).filter((key) => !existingKeys.has(key)));
		if (missingKeys.size > MAX_LEARNING_ENTRIES - existingKeys.size) {
			warnings.push(`Skipped Microsoft Teams feedback-learning migration because plugin state has room for ${MAX_LEARNING_ENTRIES - existingKeys.size} of ${missingKeys.size} missing entries; left legacy sources in place`);
			return {
				changes,
				warnings
			};
		}
		let imported = 0;
		for (const file of files) {
			if (!file.sessionKey) {
				warnings.push(`Left Microsoft Teams feedback-learning source in place because its legacy filename cannot be mapped to a session key: ${file.filePath}`);
				continue;
			}
			const key = learningStoreKey(file.storePath, file.sessionKey);
			const existing = await store.lookup(key);
			await store.register(key, {
				sessionKey: existing?.sessionKey ?? file.sessionKey,
				learnings: mergeLearnings(file.learnings, existing),
				updatedAt: Date.now()
			});
			imported++;
			await archiveLegacySource({
				filePath: file.filePath,
				changes,
				warnings
			});
		}
		if (imported > 0) changes.unshift(`Migrated ${imported} Microsoft Teams feedback-learning ${imported === 1 ? "entry" : "entries"} -> plugin state`);
		return {
			changes,
			warnings
		};
	}
}];
//#endregion
export { stateMigrations };
