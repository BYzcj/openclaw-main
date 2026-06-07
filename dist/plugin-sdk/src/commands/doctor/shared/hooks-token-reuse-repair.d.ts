import type { OpenClawConfig } from "../../../config/types.openclaw.js";
import type { DoctorConfigMutationResult } from "./config-mutation-state.js";
export declare function repairHooksTokenReuseGatewayAuth(cfg: OpenClawConfig, env?: NodeJS.ProcessEnv, createToken?: () => string): Promise<DoctorConfigMutationResult>;
