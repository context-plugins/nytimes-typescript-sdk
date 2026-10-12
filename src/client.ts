import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Archive } from "./resources/archive.js";
import { Books } from "./resources/books.js";
import { MostPopular } from "./resources/most-popular.js";
import { Rss } from "./resources/rss.js";
import { Search } from "./resources/search.js";
import { Stories } from "./resources/stories.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The New York Times developer platform is made up of several independent APIs. This document is
 * the entry point for all of them: it declares the shared server, the shared API-key security
 * scheme and the tags that group the endpoints, and then links every operation with a JSON
 * Reference (`$ref`) to the specification file that owns it. No endpoint is duplicated here - the
 * individual API files stay the single source of truth.
 *
 * | API | Version | Base path | Specification file |
 * | --- | --- | --- | --- |
 * | Article Search | 2.0.0 | `/svc/search/v2` | [`articlesearch/articlesearch-product.yaml`](./articlesearch/articlesearch-product.yaml) |
 * | Archive | 2.0.0 | `/svc/archive/v1` | [`archive/archive-product.yaml`](./archive/archive-product.yaml) |
 * | Top Stories | 2.0.0 | `/svc/topstories/v2` | [`top-stories/top-stories-product.yaml`](./top-stories/top-stories-product.yaml) |
 * | Most Popular | 2.0.0 | `/svc/mostpopular/v2` | [`most-popular/most-popular-product.yaml`](./most-popular/most-popular-product.yaml) |
 * | Books | 3.0.0 | `/svc/books/v3` | [`books/books-product.yaml`](./books/books-product.yaml) |
 * | RSS | 2.0.0 | `/services/xml/rss/nyt` | [`rss/rss-api.yaml`](./rss/rss-api.yaml) |
 *
 * ## Authentication
 *
 * Every API except the RSS feeds requires an API key, passed as the `api-key` query parameter.
 * Create one at <https://developer.nytimes.com/my-apps>. Rate limits are enforced per key and per
 * API.
 */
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

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "THE_NEW_YORK_TIMES_AP_IS_CLIENT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "TheNewYorkTimesApIsClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Article Search API - look up New York Times articles by keyword and refine the results with
   * filter queries.
   *
   * Source:
   * [`articlesearch/articlesearch-product.yaml`](./articlesearch/articlesearch-product.yaml)
   */
  get search(): Search {
    return (this.#search ??= new Search(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Archive API - every article The New York Times published in a given month, going back to 1851.
   *
   * Source: [`archive/archive-product.yaml`](./archive/archive-product.yaml)
   */
  get archive(): Archive {
    return (this.#archive ??= new Archive(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Top Stories API - the articles currently on a section front, including the homepage.
   *
   * Source: [`top-stories/top-stories-product.yaml`](./top-stories/top-stories-product.yaml)
   */
  get stories(): Stories {
    return (this.#stories ??= new Stories(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Most Popular API - the most emailed, shared and viewed articles on NYTimes.com.
   *
   * Source: [`most-popular/most-popular-product.yaml`](./most-popular/most-popular-product.yaml)
   */
  get mostPopular(): MostPopular {
    return (this.#mostPopular ??= new MostPopular(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Books API - The New York Times Best Sellers lists and the books on them.
   *
   * Source: [`books/books-product.yaml`](./books/books-product.yaml)
   */
  get books(): Books {
    return (this.#books ??= new Books(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * RSS feeds - articles ranked on a section front, served as XML. These feeds need no API key and
   * are also available on `https://rss.nytimes.com`.
   *
   * Source: [`rss/rss-api.yaml`](./rss/rss-api.yaml)
   */
  get rss(): Rss {
    return (this.#rss ??= new Rss(this.#rawClient, this.#servers));
  }
}
