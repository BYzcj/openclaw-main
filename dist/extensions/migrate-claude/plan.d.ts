import { m as MigrationProviderContext, p as MigrationPlan } from "../../types-D9orXm1n2.js";
//#region extensions/migrate-claude/plan.d.ts
declare function buildClaudePlan(ctx: MigrationProviderContext): Promise<MigrationPlan>;
//#endregion
export { buildClaudePlan };