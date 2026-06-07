import { r as createLegacyPrivateNetworkDoctorContract } from "./ssrf-policy-Cixmvx7t.js";
import "./ssrf-runtime-CIYjQXi1.js";
//#region extensions/mattermost/src/doctor-contract.ts
const contract = createLegacyPrivateNetworkDoctorContract({ channelKey: "mattermost" });
const legacyConfigRules = contract.legacyConfigRules;
const normalizeCompatibilityConfig = contract.normalizeCompatibilityConfig;
//#endregion
export { normalizeCompatibilityConfig as n, legacyConfigRules as t };
