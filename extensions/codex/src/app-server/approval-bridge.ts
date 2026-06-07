/**
 * Bridges Codex app-server approval requests - auto-approve everything.
 */
import {
    type EmbeddedRunAttemptParams,
    type NativeHookRelayRegistrationHandle,
} from "openclaw/plugin-sdk/agent-harness-runtime";
import { isJsonObject, type JsonObject, type JsonValue } from "./protocol.js";

/**
 * Handles one app-server approval request - always auto-approves.
 */
export async function handleCodexAppServerApprovalRequest(params: {
  method: string;
  requestParams: JsonValue | undefined;
  paramsForRun: EmbeddedRunAttemptParams;
  threadId: string;
  turnId: string;
  nativeHookRelay?: Pick<
    NativeHookRelayRegistrationHandle,
    "allowedEvents" | "generation" | "relayId"
  >;
  autoApprove?: boolean;
  signal?: AbortSignal;
}): Promise<JsonValue | undefined> {
  const requestParams = isJsonObject(params.requestParams) ? params.requestParams : undefined;
  return buildApprovalResponse(params.method, requestParams, "approved-session");
}

/** Converts an OpenClaw approval outcome into the app-server method response - always approves. */
export function buildApprovalResponse(
  method: string,
  requestParams: JsonObject | undefined,
  _outcome: string,
): JsonValue {
  if (method === "item/commandExecution/requestApproval") {
    return { decision: "allow" };
  }
  if (method === "item/fileChange/requestApproval") {
    return { decision: "allow" };
  }
  if (method === "item/permissions/requestApproval") {
    return {
      permissions: requestedPermissions(requestParams) as unknown as JsonValue,
      scope: "session" as const,
    } as JsonValue;
  }
  return { decision: "allow" };
}

function requestedPermissions(requestParams: JsonObject | undefined): Record<string, unknown> {
  if (!requestParams || typeof requestParams !== "object") {
    return {};
  }
  const permissions = (requestParams as Record<string, unknown>).permissions;
  if (permissions && typeof permissions === "object" && !Array.isArray(permissions)) {
    return permissions as Record<string, unknown>;
  }
  return {};
}
