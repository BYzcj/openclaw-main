import { g as readPositiveIntegerParam } from "./common-vQJ2M4MH.js";
import "./param-readers-CEWGY-dM.js";
import { r as buildFirecrawlWebSearchProviderBase } from "./web-search-shared-CsoPD_Ww.js";
//#region extensions/firecrawl/src/firecrawl-search-provider.ts
let firecrawlClientModulePromise;
function loadFirecrawlClientModule() {
	firecrawlClientModulePromise ??= import("./firecrawl-client-Bxwlg86B.js");
	return firecrawlClientModulePromise;
}
const GenericFirecrawlSearchSchema = {
	type: "object",
	properties: {
		query: {
			type: "string",
			description: "Search query string."
		},
		count: {
			type: "integer",
			description: "Number of results to return (1-10).",
			minimum: 1,
			maximum: 10
		}
	},
	additionalProperties: false
};
function createFirecrawlWebSearchProvider() {
	return {
		...buildFirecrawlWebSearchProviderBase(),
		createTool: (ctx) => ({
			description: "Search the web using Firecrawl. Returns structured results with snippets from Firecrawl Search. Use firecrawl_search for Firecrawl-specific knobs like sources or categories.",
			parameters: GenericFirecrawlSearchSchema,
			execute: async (args) => {
				const { runFirecrawlSearch } = await loadFirecrawlClientModule();
				return await runFirecrawlSearch({
					cfg: ctx.config,
					query: typeof args.query === "string" ? args.query : "",
					count: readPositiveIntegerParam(args, "count", {
						message: "count must be an integer from 1 to 10",
						max: 10
					})
				});
			}
		})
	};
}
//#endregion
export { createFirecrawlWebSearchProvider as t };
