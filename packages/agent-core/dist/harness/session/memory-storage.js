import { uuidv7 } from "./uuid.js";
import { t as BaseSessionStorage } from "../../storage-base-D3_j5zgg.js";
//#region packages/agent-core/src/harness/session/memory-storage.ts
/** Volatile session storage used by tests and in-process harness callers. */
var InMemorySessionStorage = class extends BaseSessionStorage {
	constructor(options) {
		super(options?.metadata ?? {
			id: uuidv7(),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		}, options?.entries ? [...options.entries] : []);
	}
	async setLeafId(leafId) {
		this.recordEntry(this.createLeafEntry(leafId));
	}
	async appendEntry(entry) {
		this.recordEntry(entry);
	}
};
//#endregion
export { InMemorySessionStorage };
