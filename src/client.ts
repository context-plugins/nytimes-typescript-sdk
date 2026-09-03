import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import { DEFAULT_CLIENT_OPTIONS, type ClientOptions } from "./client-options.js";
import { RawClient } from "./core/raw-client.js";
import { Archive } from "./resources/archive.js";
import { Books } from "./resources/books.js";
import { MostPopular } from "./resources/most-popular.js";
import { Rss } from "./resources/rss.js";
import { Search } from "./resources/search.js";
import { Stories } from "./resources/stories.js";
import { buildServers, type Servers } from "./servers.js";

export class TheNewYorkTimesApIsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #search?: Search;
  #archive?: Archive;
  #stories?: Stories;
  #mostPopular?: MostPopular;
  #books?: Books;
  #rss?: Rss;

  constructor(clientOptions: Partial<ClientOptions> = {}) {
    const options = { ...DEFAULT_CLIENT_OPTIONS, ...clientOptions };

    this.#rawClient = new RawClient({
      timeout: options.timeout,
      defaultHeaders: [],
      defaultQuery: [],
      defaultPathParams: [],
      fetch: options.fetch,
    });

    this.#servers = buildServers(options.serverEnvironment, options.serverOptions);

    this.#auth = buildAuthSchemes(options);
  }

  get search(): Search {
    return (this.#search ??= new Search(this.#rawClient, this.#servers, this.#auth));
  }

  get archive(): Archive {
    return (this.#archive ??= new Archive(this.#rawClient, this.#servers, this.#auth));
  }

  get stories(): Stories {
    return (this.#stories ??= new Stories(this.#rawClient, this.#servers, this.#auth));
  }

  get mostPopular(): MostPopular {
    return (this.#mostPopular ??= new MostPopular(this.#rawClient, this.#servers, this.#auth));
  }

  get books(): Books {
    return (this.#books ??= new Books(this.#rawClient, this.#servers, this.#auth));
  }

  get rss(): Rss {
    return (this.#rss ??= new Rss(this.#rawClient, this.#servers));
  }
}
