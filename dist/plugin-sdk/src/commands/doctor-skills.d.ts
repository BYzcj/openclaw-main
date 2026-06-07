import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { SkillStatusEntry } from "../skills/discovery/status.js";
import { type GhConfigDiscoveryInput } from "../skills/lifecycle/gh-config-discovery.js";
import type { DoctorPrompter } from "./doctor-prompter.js";
export { collectUnavailableAgentSkills, disableUnavailableSkillsInConfig, } from "./doctor-skills-core.js";
export declare function describeGhConfigDirHint(skills: SkillStatusEntry[]): string[];
export declare function describeGhConfigDirHintFromDiscovery(skills: SkillStatusEntry[], discoveryInput: GhConfigDiscoveryInput): string[];
export declare function formatUnavailableSkillDoctorLines(skills: SkillStatusEntry[]): string[];
export declare function maybeRepairSkillReadiness(params: {
    cfg: OpenClawConfig;
    prompter: DoctorPrompter;
}): Promise<OpenClawConfig>;
