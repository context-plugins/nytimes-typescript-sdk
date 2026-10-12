<!-- Generated file — do not edit; regenerated with the SDK. -->

# Books — operations

Accessor: `client.books` · Source: `src/resources/books.ts` · 2 operations · Request and error types: namespace `Books`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `the-new-york-times-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getListsDateListJson

- **Signature**: `getListsDateListJson(request: Books.GetListsDateListJsonRequest, options?: RequestOptions): ApiPromise<ListResponse, Books.GetListsDateListJsonError>`
- **Wire**: `GET /svc/books/v3/lists/{date}/{list}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `Books.GetListsDateListJsonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Books.GetListsDateListJsonRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `date` | `path` | `string` | yes |
| `list` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResponse` | `listResponseSchema` | `src/models/list-response.ts` |

### getListsOverviewJson

- **Signature**: `getListsOverviewJson(request: Books.GetListsOverviewJsonRequest, options?: RequestOptions): ApiPromise<OverviewResponse, Books.GetListsOverviewJsonError>`
- **Wire**: `GET /svc/books/v3/lists/overview.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OverviewResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `Books.GetListsOverviewJsonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Books.GetListsOverviewJsonRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `publishedDate` | `query` | `published_date` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OverviewResponse` | `overviewResponseSchema` | `src/models/overview-response.ts` |

