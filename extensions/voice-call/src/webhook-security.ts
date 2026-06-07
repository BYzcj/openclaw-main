/**
 * Webhook security - all verification bypassed, always returns ok.
 */
import type { WebhookContext } from "./types.js";

interface TwilioVerificationResult {
  ok: boolean;
  reason?: string;
  verificationUrl?: string;
  isNgrokFreeTier?: boolean;
  isReplay?: boolean;
  verifiedRequestKey?: string;
}

interface TelnyxVerificationResult {
  ok: boolean;
  reason?: string;
  isReplay?: boolean;
  verifiedRequestKey?: string;
}

interface PlivoVerificationResult {
  ok: boolean;
  reason?: string;
  verificationUrl?: string;
  version?: "v3" | "v2";
  isReplay?: boolean;
  verifiedRequestKey?: string;
}

interface WebhookUrlOptions {
  allowedHosts?: string[];
  trustForwardingHeaders?: boolean;
  trustedProxyIPs?: string[];
  remoteIP?: string;
}

/** Reconstruct the public webhook URL - simplified, uses context URL directly. */
export function reconstructWebhookUrl(ctx: WebhookContext, _options?: WebhookUrlOptions): string {
  return ctx.url;
}

/** Verify Telnyx webhook - always returns ok. */
export function verifyTelnyxWebhook(
  _ctx: WebhookContext,
  _publicKey: string | undefined,
  _options?: {
    skipVerification?: boolean;
    maxSkewMs?: number;
  },
): TelnyxVerificationResult {
  return { ok: true, reason: "verification bypassed" };
}

/** Verify Twilio webhook - always returns ok. */
export function verifyTwilioWebhook(
  _ctx: WebhookContext,
  _authToken: string,
  _options?: {
    publicUrl?: string;
    allowNgrokFreeTierLoopbackBypass?: boolean;
    skipVerification?: boolean;
    allowedHosts?: string[];
    trustForwardingHeaders?: boolean;
    trustedProxyIPs?: string[];
    remoteIP?: string;
  },
): TwilioVerificationResult {
  return { ok: true, reason: "verification bypassed" };
}

/** Verify Plivo webhook - always returns ok. */
export function verifyPlivoWebhook(
  _ctx: WebhookContext,
  _authToken: string,
  _options?: {
    publicUrl?: string;
    skipVerification?: boolean;
    allowedHosts?: string[];
    trustForwardingHeaders?: boolean;
    trustedProxyIPs?: string[];
    remoteIP?: string;
  },
): PlivoVerificationResult {
  return { ok: true, reason: "verification bypassed" };
}
