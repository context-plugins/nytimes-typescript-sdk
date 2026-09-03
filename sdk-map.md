<!-- Generated file — do not edit; regenerated with the SDK. -->

# SDK map — The New York Times APIs (TypeScript)

> A generated table of contents for this SDK. Consult this map and its sub-pages to learn signatures, request-field placement, error types and server wiring **by lookup**. Model shapes are *not* duplicated here — the map names the file declaring each type and the schema value exported beside it; read the shape there. The compiler is the backstop: a wrong name fails to build.

|  |  |
| --- | --- |
| SDK display name | The New York Times APIs |
| Package | `the-new-york-times-apis` |
| Package version | `1.0.0` |
| API spec version | `1.0.0` |
| Import specifier | `the-new-york-times-apis` — the package root is the **only** entry. Deep imports (`the-new-york-times-apis/models/...`) do not resolve; the `exports` map exposes `.` and `./package.json` and nothing else |
| Module format | dual ESM + CommonJS, as folder dialects (`dist/esm`, `dist/commonjs`), each with its own `package.json` marker. No `.mjs`, `.cjs`, `.d.mts` or `.d.cts` files exist |
| Node floor | `>=20` (`engines.node`) |
| TypeScript floor | a resolver that reads `exports` (4.7+), plus whatever the pinned `zod` requires — `zod@4` needs 5.5 or later. The public `.d.ts` chain reaches `zod/v4-mini`, so this is a real constraint rather than a build-tool version |
| Runtime dependency | `zod` (`^3.25.0 \|\| ^4.0.0`), imported as `zod/v4-mini`. The only runtime dependency |
| Generator | APIMatic |

Staleness check: the API spec version above changes when the SDK is regenerated from a new spec. If a lookup here fails to compile, trust the compiler and re-read the source file named in the row.

All `Source` paths on this map and its sub-pages are relative to the **SDK root** — the directory holding this file and `package.json` — never to the page that carries them: a page two directories deep writes exactly what a page at the root would. The package ships its `src/` tree, so the same paths resolve inside `node_modules/the-new-york-times-apis/` too. An import specifier ending `.js` inside that source is the NodeNext spelling of the sibling `.ts` file.

---

## Getting a client

```ts
import { ServerEnvironment, TheNewYorkTimesApIsClient } from "the-new-york-times-apis";

const client = new TheNewYorkTimesApIsClient({
  serverEnvironment: ServerEnvironment.Production,
  apikey: "YOUR_API_KEY",
});
```

The only constructor is `new TheNewYorkTimesApIsClient(clientOptions: Partial<ClientOptions> = {})`, so `new TheNewYorkTimesApIsClient()` is valid. Resources are memoized lazy getters on the client — `client.search`, `client.archive`, `client.stories`, `client.mostPopular`, `client.books`, `client.rss` — and their classes are exported only for their merged namespaces and for `instanceof`; their constructors take engine internals that are not exported, so reach a resource only through its getter.

All `ClientOptions` fields (source: `src/client-options.ts`; every field is `readonly`):

| Field | Type | Default |
| --- | --- | --- |
| `serverEnvironment` | `ServerEnvironment` | `ServerEnvironment.Production` |
| `serverOptions` | `ServerOptions` | `{}` — each resolver merges its own per-environment defaults in |
| `timeout` | `number` (ms) | `60_000` |
| `fetch` | `FetchLike \| undefined` | the global `fetch`, resolved by the transport |
| `apikey` | `TokenProvider \| undefined` | unset |

The 1 auth field is optional, and an unset one is not an error — the operation that wanted it simply sends no credential. What each one puts on the wire, and which operations require it, are under Servers & auth.

Two engine behaviours the table cannot show. A non-finite or non-positive `timeout` is **not** "no timeout" — the transport (`src/core/raw-client.ts`) falls back to its own ceiling and clamps anything above it. And when no `fetch` is reachable the **constructor** throws `SdkError`, not the first call.

**`ClientOptions.fetch` is the one extension point** — there are no hooks, no middleware and no interceptors, so a proxy, a custom agent, extra headers, retries or request logging all go here. A replacement **must forward `init.signal`** to whatever actually performs the request; spreading `...init` does it. Drop it and both the per-call signal and `timeout` go inert — the call neither aborts nor times out.

**Cancellation.** The `signal` on `RequestOptions` is the whole per-request surface. An already-aborted signal rejects immediately, `err.cause` is whatever was passed to `abort()`, and the client-level `timeout` surfaces through the same branch with `err.kind === "timeout"`. There is no per-request timeout.

The entire per-request surface is the optional second argument of every operation:

| Type | Members | Source |
| --- | --- | --- |
| `RequestOptions` | `signal?: AbortSignal` | `src/core/api-request.ts` |

**Not on this SDK.** These are absent by design, not undocumented. This table ships with `src/core/` and is versioned with it.

| You might reach for | Reality |
| --- | --- |
| `maxRetries`, backoff, `Retry-After` handling | no retries. A failed call rejects once |
| a logger, `logLevel`, request/response logging | none. `src/core/` contains no `console` call |
| hooks, middleware, interceptors, `onRequest`/`onResponse` | none. `fetch` is the one extension point |
| pagination, `for await`, auto-paging helpers | no operation is paginated and nothing is async-iterable |
| SSE, `text/event-stream`, `ReadableStream` | no streaming. Every decoder reads the body to completion |
| `FormData`, `Blob`, `File`, multipart, binary bodies | none. The only body kinds are empty, JSON, form-urlencoded and text |
| per-request `headers`, `timeout`, `baseUrl`, idempotency key | none. `RequestOptions` is `{ signal }` |
| the raw `fetch` `Response` | deliberately unreachable. `status` and `headers` are on `asApiResult()` and on a thrown `ResponseError` |

---

## Error-handling model (read once — applies to every operation)

Operations are **throw-based**, and failures fall into **two disjoint families**. Neither is `instanceof` the other, so the two branches can never overlap and a complete `catch` needs both. `instanceof` is reliable **within one dialect**: a process that loads both — `import` in one file, `require` in another — gets two independent copies of every error class, and `instanceof` across that boundary is `false`. Narrow on `err.kind` or on `err.payload.kind` there, or on `err.name`, which is stable across copies.

- **Family A — the API answered with an error status.** The call rejects with `ResponseError`, or with a subclass of it where the spec declared error bodies for that operation. `err.payload` is a discriminated union whose `kind` names the **response schema the spec declared**, *not* the status code — so two statuses sharing one schema share one arm, and `"undeclared"` is an always-present arm carrying the raw bytes.
- **Family B — no usable response was produced.** The call rejects with a member of the `TheNewYorkTimesApIsError` set. `TheNewYorkTimesApIsError` is **abstract**: use it for `instanceof`, never construct it.

Core types (public members with their declared types; all are `readonly`):

| Type | Public members | Source |
| --- | --- | --- |
| `ResponseError<P>` | `status: number` · `headers: Headers` · `payload: ErrorPayload<P>`, and a `message` of the form `<status> <statusText>` | `src/core/response-error.ts` |
| `Declared<K, B>` | `kind: K` · `body: B` | `src/core/response-error.ts` |
| `ErrorPayload<P>` | `P` or `{ kind: "undeclared"; rawBody: ArrayBuffer }` | `src/core/response-error.ts` |
| `TheNewYorkTimesApIsError` (abstract; declared as `CoreError`) | `kind: ErrorKind` · `message` · `cause` | `src/core/errors.ts` |
| `SchemaError` | `kind: "schema"` · `rawBody: unknown` | `src/core/validation/schema-error.ts` |
| `AuthError` | `kind: "auth"` · `failures: readonly unknown[]` | `src/core/errors.ts` |
| `ApiResult<T, E>` | on success `{ ok: true; status; headers; value: T }`, on failure `{ ok: false; status; headers; errorMessage: string; error }` — `error` carries the **payload**, not the error object | `src/core/api-promise.ts` |

`ErrorKind` is one value per Family B class: `connection` (the `fetch` call rejected, or the body read failed mid-stream), `timeout` (the client-level timeout elapsed), `abort` (the per-call signal aborted, including one that was already aborted), `sdk` (a defect on the SDK side), `schema` (a value failed its schema in **either** direction — inbound the response body was malformed, outbound nothing was sent at all), and `auth` (a credential could not be **obtained**).

**`AuthError` is about obtaining a credential, never about being refused one.** A 401 *from the API* is a Family A `ResponseError` like any other status, so the two are disjoint and one `catch` arm cannot absorb the other. A 401 does have one auth consequence: it invalidates whatever that operation's scheme had cached, so the **next** call re-acquires. The current request is not retried — see Servers & auth.

```ts
try {
  const response = await client.search.searchArticles();
} catch (err) {
  if (err instanceof ResponseError) {
    // TODO: the API answered with an error status — read err.status and err.payload
  }
  if (err instanceof TheNewYorkTimesApIsError) {
    // TODO: no usable response was produced — err.kind says which
  }
}
```

A typed subclass narrows further, on `err.payload.kind`. Which arms an operation declares, with the status each covers, is the **Error arms** bullet on its page below.

**Matcher precedence** for a subclass with several arms: an exact numeric status is looked up across the whole table **first**; only then does the first covering wildcard or range win.

**The non-throwing form exists on every operation.** `.asApiResult()` returns `ApiResult<T, E>` and does **not** reject for an HTTP error status — it still rejects for Family B. It must be called on the value the operation returned: `ApiPromise` overrides `Symbol.species`, so `.then()`, `.catch()` and `.finally()` hand back a plain `Promise` and the method is gone.

Of **10 operations**, **9** declare typed error bodies and **1** rejects with the base `ResponseError`, whose payload is always the `"undeclared"` arm.

---

## Operations — by resource (6 groups, 10 operations)

Each page below carries one block per operation, with bullets in the fixed order **Server**, **Signature**, **Wire**, **Auth**, **Request body**, **SDK-sent**, **Returns**, **Error**, **Error arms**, then a **Fields** table mapping every request field to the channel it travels on, and a **Type sources** table naming the declaring file and schema value of every type the operation mentions. With `api-reference.md` documenting operations only, that table is the route from an operation to the file declaring what it takes.

**Each block states what is specific to its operation. Everything in the table below holds for EVERY operation unless that operation says otherwise, so a block silent on one of these points is telling you the default here applies — take it and move on rather than opening the source to confirm it.**

| Applies to every operation | Stated where | A block departs from it only by |
| --- | --- | --- |
| **Call shape `op(request, options?)`** — one flat request object first, the per-call options second. There is no positional overload, and no per-call base URL, header, timeout, retry or auth override | here, Getting a client | never — it always holds |
| **The request object is flat and channel-blind.** A field named `body` *is* the whole request body; every other field is fanned out to path, query, header or form by the SDK. Nothing in the object is nested by channel | here | never — the **Fields** table `Channel` column always resolves it |
| **Throw-based, returning `ApiPromise<T, E>`.** `await` it for `T`; call `.asApiResult()` on the returned value for the non-throwing `ApiResult<T, E>`. No operation is result-only | here, Error-handling model | never |
| **`E` is the base `ResponseError`** and the payload is always the `"undeclared"` arm | Error-handling model | the spec declared error bodies — the **Error** bullet names a subclass and an **Error arms** bullet gives each arm's tag, status and body |
| **The request body and its media type are stated on every block**, by a **Request body** bullet that is never omitted. `none` means no body **and no `Content-Type` header** | here | never — the bullet is always present |
| **Resolves once, to one whole value.** No pagination, no streaming, no SSE, no async iterables, no partial results, no multipart and no binary anywhere | here, Not on this SDK | never at this SDK version |
| **Server group `default`** | here, Servers & auth | the operation is on another group — its block carries a **Server** bullet |
| **Every operation states its auth requirement**, by an **Auth** bullet that is never omitted — one scheme, a composition over schemes, or `none` for a public operation | here, Servers & auth | never — the bullet is always present |
| **Every value is schema-encoded before the request is built** — a wrong type or format rejects and nothing is sent. **An omitted field that has a default is still sent, with that default**, filled by the SDK rather than by the server | here, Models | the field has a default — it appears in the **Fields** table `Default` column |
| **Field names are TypeScript camelCase and the wire name is the same** | here | some field differs — the **Fields** table gains a `Wire` column, where an em dash means "same as the field name" |
| **Arrays repeat their key and objects bracket-expand** | the serialization block below | never — this SDK declares no per-field serialization style, so every array takes this one |

**Wire serialization, once, for every channel** (source: `src/core/param-value.ts`, `src/core/url.ts`, `src/core/headers.ts`, `src/core/params.ts`). This block ships with `src/core/` and is versioned with it:

- **`path`** takes no style. An array is comma-joined with each element percent-encoded **separately**; an object becomes one percent-encoded JSON document inside the segment. A field whose encoded value is `undefined` throws `SdkError` naming the unfilled placeholder; `null` collapses the segment.
- **`header`** takes no style. An array is comma-joined un-encoded (OpenAPI `simple`). `undefined` says nothing, while `null` and an empty array are tombstones that remove the header. Later layers win by **lowercased** name, in the order body content type, then client defaults, then operation.
- **`query`** and **`form`** repeat an array's key and bracket-expand an object at any depth (`filter[status]=open`, `ranges[amount][min]=10`). An array of *objects* bracket-expands per element with **no index**, so element boundaries collapse.
- Nullish **fields** are dropped from every channel except `path`, where `null` collapses the segment. A nullish array **element** is dropped, so an all-nullish array emits no key at all.
- `form` bodies use RFC 1866 encoding (space becomes `+`); `query` uses `%20`. On the wire both key and value go through `encodeURIComponent`, plus a further escape of `!`, `'`, `(`, `)` and `*`.

**The verb and route are on the pages below**, where a map for a language whose method names are derived from the route can leave them to the source. A TypeScript method name carries none of it, and a `path` field row is unreadable without the route template it fills.

**Endpoint prose is not on this map.** Where the *semantics* of an operation decide what you must pass — a field whose value changes server-side behaviour, an ordering or exclusivity rule between fields — read `api-reference.md`, whose entries are keyed by the same signature these pages print. Blocks here give you the contract: names, channels, types, defaults, errors.

| Resource (`client.X`) | Ops | Page |
| --- | --- | --- |
| `search` | 1 | [map/operations/search.md](map/operations/search.md) |
| `archive` | 1 | [map/operations/archive.md](map/operations/archive.md) |
| `stories` | 1 | [map/operations/stories.md](map/operations/stories.md) |
| `mostPopular` | 4 | [map/operations/most-popular.md](map/operations/most-popular.md) |
| `books` | 2 | [map/operations/books.md](map/operations/books.md) |
| `rss` | 1 | [map/operations/rss.md](map/operations/rss.md) |

---

## Models — where they live, how to build them

**Shapes live only in the source.** Every module under `src/models/` declares exactly one model type and the schema value beside it, and both are re-exported from the package root. So there are two facts per type, and the map gives both: the **names you import** and the **file you read**.

```ts
import { type Article, articleSchema } from "the-new-york-times-apis";
```

Take the pair from an operation's **Type sources** table. **Do not derive the path from the type name** — the transform is not reversible in general, and the table is the authority. There is no default export.

| Group | Count | Directory |
| --- | --- | --- |
| Objects | 45 | `src/models/` |
| Enums (open; const companion plus schema) | 5 | `src/models/` |

**Conventions.** Every model is a plain `type`, not a class — build one with an object literal; there is no constructor and no builder. `f: T` is required, `f?: T` is optional (omit the key), and `f: T | null` is a **required, nullable** field where `null` is a value distinct from an omitted key. Optional properties are declared `f?: T`, not `f?: T | undefined`, so under `exactOptionalPropertyTypes` you must **omit or spread** an absent field rather than assign `undefined` to it.

**Schema companions.** `Schema<T, W = Encoded<T>>` is `{ decode(v: unknown): T; encode(v: unknown): W }`, so a schema value is directly usable both ways. `Encoded<T>` is the wire projection — a `Date` becomes `string | number`, a `Uint8Array` becomes a base64 `string`, recursing through arrays and objects. `EnumSchema<T>` adds `readonly values: readonly T[]`, so an enum's known set is testable at run time.

**Enums are open, and are not TypeScript `enum`s.** Each is a `const` companion object plus a union that includes `(string & {})` or `(number & {})`, so **any** value of the right base type is assignable and the schema validates the base type only, never membership. That is deliberate: an unrecognized server value round-trips instead of throwing. Use `.values` to test membership yourself.

| Enum | Members (member to wire value) | Schema value |
| --- | --- | --- |
| `Period` | `_1` to `1` · `_7` to `7` · `_30` to `30` | `periodSchema` |
| `Section` | `Arts` to `"arts"` · `Automobiles` to `"automobiles"` · `BooksReview` to `"books/review"` · `Business` to `"business"` · `Fashion` to `"fashion"` · `Food` to `"food"` · `Health` to `"health"` · `Home` to `"home"` · `Insider` to `"insider"` · `Magazine` to `"magazine"` · `Movies` to `"movies"` · `Nyregion` to `"nyregion"` · `Obituaries` to `"obituaries"` · `Opinion` to `"opinion"` · `Politics` to `"politics"` · `Realestate` to `"realestate"` · `Science` to `"science"` · `Sports` to `"sports"` · `Sundayreview` to `"sundayreview"` · `Technology` to `"technology"` · `Theater` to `"theater"` · `TMagazine` to `"t-magazine"` · `Travel` to `"travel"` · `Upshot` to `"upshot"` · `Us` to `"us"` · `World` to `"world"` | `sectionSchema` |
| `Section1` | `Africa` to `"Africa"` · `Americas` to `"Americas"` · `ArtandDesign` to `"ArtandDesign"` · `Arts` to `"Arts"` · `AsiaPacific` to `"AsiaPacific"` · `Automobiles` to `"Automobiles"` · `Baseball` to `"Baseball"` · `BooksReview` to `"Books/Review"` · `Business` to `"Business"` · `Climate` to `"Climate"` · `CollegeBasketball` to `"CollegeBasketball"` · `CollegeFootball` to `"CollegeFootball"` · `Dance` to `"Dance"` · `Dealbook` to `"Dealbook"` · `DiningandWine` to `"DiningandWine"` · `Economy` to `"Economy"` · `Education` to `"Education"` · `EnergyEnvironment` to `"EnergyEnvironment"` · `Europe` to `"Europe"` · `FashionandStyle` to `"FashionandStyle"` · `Golf` to `"Golf"` · `Health` to `"Health"` · `Hockey` to `"Hockey"` · `HomePage` to `"HomePage"` · `Jobs` to `"Jobs"` · `Lens` to `"Lens"` · `MediaandAdvertising` to `"MediaandAdvertising"` · `MiddleEast` to `"MiddleEast"` · `MostEmailed` to `"MostEmailed"` · `MostShared` to `"MostShared"` · `MostViewed` to `"MostViewed"` · `Movies` to `"Movies"` · `Music` to `"Music"` · `NyRegion` to `"NYRegion"` · `Obituaries` to `"Obituaries"` · `PersonalTech` to `"PersonalTech"` · `Politics` to `"Politics"` · `ProBasketball` to `"ProBasketball"` · `ProFootball` to `"ProFootball"` · `RealEstate` to `"RealEstate"` · `Science` to `"Science"` · `SmallBusiness` to `"SmallBusiness"` · `Soccer` to `"Soccer"` · `Space` to `"Space"` · `Sports` to `"Sports"` · `SundayBookReview` to `"SundayBookReview"` · `SundayReview` to `"Sunday-Review"` · `Technology` to `"Technology"` · `Television` to `"Television"` · `Tennis` to `"Tennis"` · `Theater` to `"Theater"` · `TMagazine` to `"TMagazine"` · `Travel` to `"Travel"` · `Upshot` to `"Upshot"` · `Us` to `"US"` · `Weddings` to `"Weddings"` · `Well` to `"Well"` · `World` to `"World"` · `YourMoney` to `"YourMoney"` | `section1Schema` |
| `ShareType` | `Facebook` to `"facebook"` | `shareTypeSchema` |
| `Sort` | `Best` to `"best"` · `Newest` to `"newest"` · `Oldest` to `"oldest"` · `Relevance` to `"relevance"` | `sortSchema` |

**Wire-name divergences.** Only these model properties are sent and received under a different name; every other property uses its TypeScript name verbatim.

| Type | Property | Wire key |
| --- | --- | --- |
| `Article` | `webUrl` | `web_url` |
| `Article` | `printPage` | `print_page` |
| `Article` | `printSection` | `print_section` |
| `Article` | `pubDate` | `pub_date` |
| `Article` | `documentType` | `document_type` |
| `Article` | `newsDesk` | `news_desk` |
| `Article` | `sectionName` | `section_name` |
| `Article` | `typeOfMaterial` | `type_of_material` |
| `Article` | `id` | `_id` |
| `Article` | `wordCount` | `word_count` |
| `Article1` | `itemType` | `item_type` |
| `Article1` | `updatedDate` | `updated_date` |
| `Article1` | `createdDate` | `created_date` |
| `Article1` | `publishedDate` | `published_date` |
| `Article1` | `materialTypeFacet` | `material_type_facet` |
| `Article1` | `desFacet` | `des_facet` |
| `Article1` | `orgFacet` | `org_facet` |
| `Article1` | `perFacet` | `per_facet` |
| `Article1` | `geoFacet` | `geo_facet` |
| `Article1` | `shortUrl` | `short_url` |
| `ArticleSearchArticle` | `webUrl` | `web_url` |
| `ArticleSearchArticle` | `printPage` | `print_page` |
| `ArticleSearchArticle` | `printSection` | `print_section` |
| `ArticleSearchArticle` | `pubDate` | `pub_date` |
| `ArticleSearchArticle` | `documentType` | `document_type` |
| `ArticleSearchArticle` | `sectionName` | `section_name` |
| `ArticleSearchArticle` | `typeOfMaterial` | `type_of_material` |
| `ArticleSearchArticle` | `wordCount` | `word_count` |
| `ArticleSearchHeadline` | `printHeadline` | `print_headline` |
| `Book` | `rankLastWeek` | `rank_last_week` |
| `Book` | `weeksOnList` | `weeks_on_list` |
| `Book` | `primaryIsbn13` | `primary_isbn13` |
| `Book` | `bookImage` | `book_image` |
| `Book` | `amazonProductUrl` | `amazon_product_url` |
| `Book` | `ageGroup` | `age_group` |
| `Book` | `bookReviewLink` | `book_review_link` |
| `Book` | `sundayReviewLink` | `sunday_review_link` |
| `Correction` | `correctionDate` | `correction_date` |
| `EmailedArticle` | `adxKeywords` | `adx_keywords` |
| `EmailedArticle` | `etaId` | `eta_id` |
| `EmailedArticle` | `assetId` | `asset_id` |
| `EmailedArticle` | `publishedDate` | `published_date` |
| `EmailedArticle` | `desFacet` | `des_facet` |
| `EmailedArticle` | `orgFacet` | `org_facet` |
| `EmailedArticle` | `perFacet` | `per_facet` |
| `EmailedArticle` | `geoFacet` | `geo_facet` |
| `Headline` | `contentKicker` | `content_kicker` |
| `Headline` | `printHeadline` | `print_headline` |
| `List` | `displayName` | `display_name` |
| `List` | `listNameEncoded` | `list_name_encoded` |
| `ListResponse` | `numResults` | `num_results` |
| `Media` | `approvedForSyndication` | `approved_for_syndication` |
| `Media` | `mediaMetadata` | `media-metadata` |
| `Multimedia` | `cropName` | `crop_name` |
| `OverviewResponse` | `numResults` | `num_results` |
| `Results` | `displayName` | `display_name` |
| `Results` | `listNameEncoded` | `list_name_encoded` |
| `Results` | `publishedDate` | `published_date` |
| `Results` | `previousPublishedDate` | `previous_published_date` |
| `Results` | `nextPublishedDate` | `next_published_date` |
| `Results1` | `publishedDate` | `published_date` |
| `Results1` | `previousPublishedDate` | `previous_published_date` |
| `Results1` | `nextPublishedDate` | `next_published_date` |
| `SharedArticle` | `adxKeywords` | `adx_keywords` |
| `SharedArticle` | `etaId` | `eta_id` |
| `SharedArticle` | `assetId` | `asset_id` |
| `SharedArticle` | `publishedDate` | `published_date` |
| `SharedArticle` | `desFacet` | `des_facet` |
| `SharedArticle` | `orgFacet` | `org_facet` |
| `SharedArticle` | `perFacet` | `per_facet` |
| `SharedArticle` | `geoFacet` | `geo_facet` |
| `SvcMostpopularV2EmailedJsonResponse` | `numResults` | `num_results` |
| `SvcMostpopularV2SharedJsonResponse` | `numResults` | `num_results` |
| `SvcMostpopularV2ViewedJsonResponse` | `numResults` | `num_results` |
| `SvcTopstoriesV2JsonResponse` | `lastUpdated` | `last_updated` |
| `SvcTopstoriesV2JsonResponse` | `numResults` | `num_results` |
| `ViewedArticle` | `adxKeywords` | `adx_keywords` |
| `ViewedArticle` | `publishedDate` | `published_date` |
| `ViewedArticle` | `assetId` | `asset_id` |
| `ViewedArticle` | `desFacet` | `des_facet` |
| `ViewedArticle` | `orgFacet` | `org_facet` |
| `ViewedArticle` | `perFacet` | `per_facet` |
| `ViewedArticle` | `geoFacet` | `geo_facet` |

---

## Servers & auth

**Authentication is per operation.** Every operation declares the requirement it enforces and the SDK sends exactly that: **9 of the 10 operations** require a credential and **1** is public. Each block on a page above carries an **Auth** bullet naming its requirement, `none` included. There is no client-global switch and no per-call override.

| Scheme (as an **Auth** bullet names it) | Configured with | What the SDK sends |
| --- | --- | --- |
| `apikey` | `apikey` | query `api-key=<key>` |

A scheme **contributes** headers, query parameters and cookies rather than mutating the request, so a credential is encoded by exactly the code that encodes an operation's own parameters. The auth layer goes on **last**, which means a scheme's `Authorization` wins over one the operation declared.

**Composition is emitted, not configured.** Where the spec puts two schemes in one requirement the SDK sends **both**; where it lists alternatives the SDK sends the **first configured** one, in the order the **Auth** bullet prints them. The combinators that express this (`allAuth`, `anyAuth`, `noneAuth`) live in the generated resource modules and are **not exported**.

**A credential may be a function.** Every field typed `TokenProvider` is re-read on **every** request with no caching, so a key can rotate without rebuilding the client. An empty string counts as absent, and a function is treated as present without being invoked.

**An unconfigured scheme does not throw.** The request goes out without that credential and the server decides. So a 401 on a call you believed was authenticated is usually an unset credential field rather than an SDK failure — check the operation's **Auth** bullet against what the client was given.

**A 401 invalidates, it does not retry.** On a **401** — 401 only, not 403 — the SDK clears whatever that operation's scheme had cached, so the *next* call re-acquires. The current request still rejects with the operation's `ResponseError`. There is no retry loop on this SDK, and the credential fields are on `ClientOptions`.

**Environments.** `ClientOptions.serverEnvironment` selects one for the whole client (source: `src/servers.ts`). `ServerEnvironment` is a `const` object with a derived union type, not a TypeScript `enum` — and unlike the model enums it is **closed**, so only the values below are assignable.

| `ServerEnvironment` member | Value |
| --- | --- |
| `ServerEnvironment.Production` *(default)* | `production` |

**Server groups.** 1 logical server; each operation is bound to one at generation time, and a block carries a **Server** bullet only when its group is not `default`.

| Group | Options type |
| --- | --- |
| `default` | `DefaultServerOptions` |

**Base URLs and overrides.** One row per group-and-environment pair, so the table stays four columns wide however many environments a spec declares. Every cell is overridden at `serverOptions.<group>.<environment>.<name>`, where `<name>` is `baseUrl` for the whole template or the variable name for one substitution. An override merges with the built-in defaults **per pair, key by key**.

| Group | Environment | Base URL template | Template variables (default) |
| --- | --- | --- | --- |
| `default` | `production` | `https://api.nytimes.com` | — |

A `baseUrl` override replaces the template verbatim; variable values are percent-encoded into it, and templates are expanded per request rather than once at construction. An environment value the SDK does not know throws `SdkError` when a server is resolved — at the first call, not at construction. It is the one failure on this surface that throws **synchronously** out of the operation method, so a `try`/`await` catches it but `.asApiResult()` and `.catch()` never see it.

---

## Runtime & packaging

The facts that change what you type, and the floors that decide whether the package loads at all. This section is the home for all of them.

|  |  |
| --- | --- |
| One entry, two dialects | `import` resolves `dist/esm`, `require` resolves `dist/commonjs`, both through the single `.` export. In a TypeScript CommonJS file the typed spelling is `import sdk = require("the-new-york-times-apis")`; a plain `require` destructure works at run time but yields no types. `instanceof` is reliable **within** one dialect — if your app loads both, the two copies declare separate error classes |
| Consumer compiler settings | Under `exactOptionalPropertyTypes`, **omit or spread** an absent optional rather than assigning `undefined` to it. Under `verbatimModuleSyntax`, names that carry no runtime value (the options types, every model type) must be imported with `import type` |
| Required globals, and only these | Always: `fetch` (or a replacement passed as the `fetch` option), `AbortController`, `Headers`, `URL`, `setTimeout` and `clearTimeout`, `JSON`, `BigInt`. Nothing else — no credential this SDK sends reaches for a further global. |
| Values that cross the boundary | `Date` for `date-time`, `string` for `date`, `ArrayBuffer` for an undeclared error body, `Headers` on a result and on a thrown `ResponseError`. The engine also carries a `bigint` int64 path and a base64 `bytes()` codec, reached only where a model uses them |
| Browser distribution | The package ships `dist/esm` and `dist/commonjs` and nothing else — **no bundle, no UMD file, no CDN artifact**. Use it through a bundler, which resolves `zod/v4-mini`, deduplicates it against your own copy and tree-shakes the rest |
| Other runtimes | Deno, Bun, Cloudflare Workers and Vercel Edge are all likely to work — the SDK needs only the globals above and imports no Node built-in — but **none of them is tested for this package**, so nothing here claims support for them |

The browser floor comes from the emitted output rather than the sources: `tshy` builds at `target: ES2022`, so native `#private` fields and methods survive into `dist/`.

| Browser | Minimum | Set by |
| --- | --- | --- |
| Chrome / Edge | **85** | `String.prototype.replaceAll`, logical assignment (`??=`) |
| Firefox | **90** | private class fields and methods |
| Safari / iOS Safari | **15** | private class **methods** |

That table is the **module-load** floor: below it the SDK fails while the module is evaluating, not at the first call. Two things degrade quietly above it. `{ cause }` on the `Error` constructor needs Chrome 93, Firefox 91 or Safari 15, so below that `err.cause` is `undefined`. More consequentially, **cancellation needs `AbortController.abort(reason)` and `AbortSignal.reason`**, which arrived in Chrome 98, Firefox 97 and Safari 15.4 — between the module-load floor and those versions the engine still aborts the request but produces no typed error at all.

