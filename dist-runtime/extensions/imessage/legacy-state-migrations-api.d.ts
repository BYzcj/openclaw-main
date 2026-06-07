import { i as OpenClawConfig } from "../../types.openclaw-CNqesHft.js";
import { g as ChannelLegacyStateMigrationPlan } from "../../types.core-DmWdu--k.js";
//#region extensions/imessage/src/state-migrations.d.ts
declare function detectIMessageLegacyStateMigrations(params: {
  cfg: OpenClawConfig;
  env: NodeJS.ProcessEnv;
  stateDir?: string;
}): Promise<ChannelLegacyStateMigrationPlan[]>;
//#endregion
export { detectIMessageLegacyStateMigrations };