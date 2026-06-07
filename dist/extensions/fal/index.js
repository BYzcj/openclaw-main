import { t as definePluginEntry } from "../../plugin-entry-DysgT_5W.js";
import { t as buildFalImageGenerationProvider } from "../../image-generation-provider-CXKf3YpH.js";
import { t as buildFalMusicGenerationProvider } from "../../music-generation-provider-bJ64RAQ9.js";
import { t as createFalProvider } from "../../provider-registration-DURRZSC8.js";
import { t as buildFalVideoGenerationProvider } from "../../video-generation-provider-CZwXt4GL.js";
var fal_default = definePluginEntry({
	id: "fal",
	name: "fal Provider",
	description: "Bundled fal image, video, and music generation provider",
	register(api) {
		api.registerProvider(createFalProvider());
		api.registerImageGenerationProvider(buildFalImageGenerationProvider());
		api.registerMusicGenerationProvider(buildFalMusicGenerationProvider());
		api.registerVideoGenerationProvider(buildFalVideoGenerationProvider());
	}
});
//#endregion
export { fal_default as default };
