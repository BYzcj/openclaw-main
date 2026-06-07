import { t as definePluginEntry } from "../../plugin-entry-DysgT_5W.js";
import { t as createPerplexityWebSearchProvider } from "../../perplexity-web-search-provider-CbKlh7M6.js";
//#region extensions/perplexity/index.ts
var perplexity_default = definePluginEntry({
	id: "perplexity",
	name: "Perplexity Plugin",
	description: "Bundled Perplexity plugin",
	register(api) {
		api.registerWebSearchProvider(createPerplexityWebSearchProvider());
	}
});
//#endregion
export { perplexity_default as default };
