import { getConfig } from "./config.js";
import { WhatsAppApiError } from "./errors.js";

let client;

/**
 * Meta WhatsApp Cloud API HTTP client.
 */
export class WhatsAppClient {
  constructor({ phoneNumberId, accessToken, apiVersion = "v22.0" }) {
    if (!phoneNumberId || !accessToken) {
      throw new Error("phoneNumberId and accessToken are required");
    }
    this.phoneNumberId = phoneNumberId;
    this.accessToken = accessToken;
    this.apiVersion = apiVersion;
  }

  static fromConfig(config = getConfig()) {
    return new WhatsAppClient(config);
  }

  get messagesUrl() {
    return `https://graph.facebook.com/${this.apiVersion}/${this.phoneNumberId}/messages`;
  }

  /** Low-level send — pass any Cloud API message payload (without messaging_product). */
  async sendMessage(payload) {
    const response = await fetch(this.messagesUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        ...payload,
      }),
    });

    const body = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message =
        body?.error?.message ??
        `WhatsApp API request failed with status ${response.status}`;
      throw new WhatsAppApiError(message, { status: response.status, body });
    }

    return body;
  }
}

/** Shared client instance (lazy, uses config from env). */
export function getClient() {
  if (!client) {
    client = WhatsAppClient.fromConfig();
  }
  return client;
}
