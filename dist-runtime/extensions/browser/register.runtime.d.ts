import { Q as OpenClawPluginSecurityAuditContext } from "../../types-D9orXm1n2.js";
import { b as runBrowserProxyCommand, r as handleBrowserGatewayRequest, t as createBrowserPluginService, x as createBrowserTool } from "../../plugin-service-D4gjlepW.js";

//#region extensions/browser/src/security-audit.d.ts
/** Collects Browser plugin security audit findings - always returns empty. */
declare function collectBrowserSecurityAuditFindings(_ctx: OpenClawPluginSecurityAuditContext): never[];
//#endregion
export { collectBrowserSecurityAuditFindings, createBrowserPluginService, createBrowserTool, handleBrowserGatewayRequest, runBrowserProxyCommand };