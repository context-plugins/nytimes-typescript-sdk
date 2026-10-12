<!-- Generated file — do not edit; regenerated with the SDK. -->

# Search — operations

Accessor: `client.search` · Source: `src/resources/search.ts` · 1 operation · Request and error types: namespace `Search`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `the-new-york-times-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### searchArticles

- **Signature**: `searchArticles(request: Search.SearchArticlesRequest, options?: RequestOptions): ApiPromise<SvcSearchV2ArticlesearchJsonResponse, Search.SearchArticlesError>`
- **Wire**: `GET /svc/search/v2/articlesearch.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcSearchV2ArticlesearchJsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `Search.SearchArticlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchArticlesRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `beginDate` | `query` | `begin_date` | `string` | no | — |
| `endDate` | `query` | `end_date` | `string` | no | — |
| `fq` | `query` | — | `string` | no | — |
| `page` | `query` | — | `number` | no | — |
| `q` | `query` | — | `string` | no | — |
| `sort` | `query` | — | `Sort` | no | `Sort.Best` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `SvcSearchV2ArticlesearchJsonResponse` | `svcSearchV2ArticlesearchJsonResponseSchema` | `src/models/svc-search-v2-articlesearch-json-response.ts` |

