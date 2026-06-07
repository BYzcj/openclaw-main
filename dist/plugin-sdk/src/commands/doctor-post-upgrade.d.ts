import { type PostUpgradeReport } from "./doctor-post-upgrade.types.js";
export declare function runPostUpgradeProbes(params: {
    installsPath?: string;
    stateDir?: string;
}): Promise<PostUpgradeReport>;
