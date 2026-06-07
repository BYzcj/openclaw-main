import { l as ImageGenerationProvider } from "../../types-BvyhIUEQ.js";
import { a as fetchWithSsrFGuard } from "../../fetch-guard-CyYhXNtF.js";
//#region extensions/fal/image-generation-provider.d.ts
declare function setFalFetchGuardForTesting(impl: typeof fetchWithSsrFGuard | null): void;
declare function buildFalImageGenerationProvider(): ImageGenerationProvider;
//#endregion
export { buildFalImageGenerationProvider, setFalFetchGuardForTesting };