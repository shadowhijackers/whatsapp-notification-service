import { getClient } from "./client.js";
import { normalizePhone } from "./utils.js";

/**
 * @param {string} to - E.164 without + (e.g. 919876543210)
 * @param {string} body
 * @param {{ previewUrl?: boolean, client?: import('./client.js').WhatsAppClient }} [options]
 */
export async function sendTextMessage(to, body, options = {}) {
  if (!to || !body) {
    throw new Error("Both `to` and `body` are required");
  }

  const { previewUrl, client = getClient() } = options;

  return client.sendMessage({
    to: normalizePhone(to),
    type: "text",
    text: {
      preview_url: previewUrl ?? false,
      body,
    },
  });
}
