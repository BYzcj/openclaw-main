import { l as HealthCheck } from "../../health-Cpzexn9m.js";

//#region extensions/policy/src/doctor/register.d.ts
type PolicyDoctorRegistrationHost = {
  readonly registerHealthCheck: (check: HealthCheck) => void;
};
declare function registerPolicyDoctorChecks(_host?: PolicyDoctorRegistrationHost): void;
//#endregion
export { registerPolicyDoctorChecks };