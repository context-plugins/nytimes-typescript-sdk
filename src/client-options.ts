import type { TokenProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /** API key issued from https://developer.nytimes.com/my-apps. Not required for the RSS feeds. */
  readonly apikey?: TokenProvider | undefined;
};

type ServerOptions = {
  /** The New York Times API production server */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
