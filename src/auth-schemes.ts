import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyQueryAuth } from "./core/auth/schemes.js";

export type AuthSchemes = {
  readonly apikey: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    apikey: apiKeyQueryAuth({ name: "api-key", token: options.apikey }),
  };
}
