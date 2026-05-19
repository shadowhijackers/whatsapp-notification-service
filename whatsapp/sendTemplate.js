import { getClient } from "./client.js";
import { normalizePhone, textParameters } from "./utils.js";

/**
 * @param {string} to
 * @param {string} templateName
 * @param {string} languageCode - e.g. en_US
 * @param {object} [options]
 * @param {string[]} [options.bodyParams]
 * @param {string[]} [options.headerParams]
 * @param {object[]} [options.components]
 * @param {import('./client.js').WhatsAppClient} [options.client]
 */
export async function sendTemplateMessage(
  to,
  templateName,
  languageCode,
  options = {}
) {
  if (!to || !templateName || !languageCode) {
    throw new Error("`to`, `templateName`, and `languageCode` are required");
  }

  const { client = getClient(), bodyParams, headerParams, components: rawComponents } =
    options;

  let components = rawComponents;

  if (!components) {
    components = [];

    if (headerParams?.length) {
      components.push({
        type: "header",
        parameters: textParameters(headerParams),
      });
    }

    if (bodyParams?.length) {
      components.push({
        type: "body",
        parameters: textParameters(bodyParams),
      });
    }
  }

  const template = {
    name: templateName,
    language: { code: languageCode },
  };

  if (components?.length) {
    template.components = components;
  }

  return client.sendMessage({
    to: normalizePhone(to),
    type: "template",
    template,
  });
}
