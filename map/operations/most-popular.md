<!-- Generated file — do not edit; regenerated with the SDK. -->

# MostPopular — operations

Accessor: `client.mostPopular` · Source: `src/resources/most-popular.ts` · 4 operations · Request and error types: namespace `MostPopular`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `the-new-york-times-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMostEmailedArticles

- **Signature**: `getMostEmailedArticles(request: MostPopular.GetMostEmailedArticlesRequest, options?: RequestOptions): ApiPromise<SvcMostpopularV2EmailedJsonResponse, MostPopular.GetMostEmailedArticlesError>`
- **Wire**: `GET /svc/mostpopular/v2/emailed/{period}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcMostpopularV2EmailedJsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `MostPopular.GetMostEmailedArticlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MostPopular.GetMostEmailedArticlesRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `period` | `path` | `Period` | no | `Period._1` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Period` | `periodSchema` | `src/models/period.ts` |
| `SvcMostpopularV2EmailedJsonResponse` | `svcMostpopularV2EmailedJsonResponseSchema` | `src/models/svc-mostpopular-v2-emailed-json-response.ts` |

### getMostSharedArticles

- **Signature**: `getMostSharedArticles(request: MostPopular.GetMostSharedArticlesRequest, options?: RequestOptions): ApiPromise<SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesError>`
- **Wire**: `GET /svc/mostpopular/v2/shared/{period}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcMostpopularV2SharedJsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `MostPopular.GetMostSharedArticlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MostPopular.GetMostSharedArticlesRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `period` | `path` | `Period` | no | `Period._1` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Period` | `periodSchema` | `src/models/period.ts` |
| `SvcMostpopularV2SharedJsonResponse` | `svcMostpopularV2SharedJsonResponseSchema` | `src/models/svc-mostpopular-v2-shared-json-response.ts` |

### getMostSharedArticlesByType

- **Signature**: `getMostSharedArticlesByType(request: MostPopular.GetMostSharedArticlesByTypeRequest, options?: RequestOptions): ApiPromise<SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesByTypeError>`
- **Wire**: `GET /svc/mostpopular/v2/shared/{period}/{share_type}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcMostpopularV2SharedJsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `MostPopular.GetMostSharedArticlesByTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MostPopular.GetMostSharedArticlesByTypeRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `period` | `path` | — | `Period` | no | `Period._1` |
| `shareType` | `path` | `share_type` | `ShareType` | no | `ShareType.Facebook` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Period` | `periodSchema` | `src/models/period.ts` |
| `ShareType` | `shareTypeSchema` | `src/models/share-type.ts` |
| `SvcMostpopularV2SharedJsonResponse` | `svcMostpopularV2SharedJsonResponseSchema` | `src/models/svc-mostpopular-v2-shared-json-response.ts` |

### getMostViewedArticles

- **Signature**: `getMostViewedArticles(request: MostPopular.GetMostViewedArticlesRequest, options?: RequestOptions): ApiPromise<SvcMostpopularV2ViewedJsonResponse, MostPopular.GetMostViewedArticlesError>`
- **Wire**: `GET /svc/mostpopular/v2/viewed/{period}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcMostpopularV2ViewedJsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `MostPopular.GetMostViewedArticlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MostPopular.GetMostViewedArticlesRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `period` | `path` | `Period` | no | `Period._1` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Period` | `periodSchema` | `src/models/period.ts` |
| `SvcMostpopularV2ViewedJsonResponse` | `svcMostpopularV2ViewedJsonResponseSchema` | `src/models/svc-mostpopular-v2-viewed-json-response.ts` |

