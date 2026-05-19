function requireEnv(env, name) {
  const value = env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

let cached;

/**
 * Load WhatsApp config from environment.
 * Call `import "dotenv/config"` in your app before using this module.
 *
 * @param {NodeJS.ProcessEnv} [env=process.env]
 */
export function loadConfig(env = process.env) {
  cached = {
    phoneNumberId: requireEnv(env, "WA_PHONE_NUMBER_ID"),
    accessToken: requireEnv(env, "WA_ACCESS_TOKEN"),
    apiVersion: env.WA_API_VERSION ?? "v22.0",
  };
  return cached;
}

/** @returns {{ phoneNumberId: string, accessToken: string, apiVersion: string }} */
export function getConfig() {
  if (!cached) {
    loadConfig();
  }
  return cached;
}
