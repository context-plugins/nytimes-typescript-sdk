<!-- Generated file — do not edit; regenerated with the SDK. -->

# Stories — operations

Accessor: `client.stories` · Source: `src/resources/stories.ts` · 1 operation · Request and error types: namespace `Stories`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `the-new-york-times-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTopStoriesBySection

- **Signature**: `getTopStoriesBySection(request: Stories.GetTopStoriesBySectionRequest, options?: RequestOptions): ApiPromise<SvcTopstoriesV2JsonResponse, Stories.GetTopStoriesBySectionError>`
- **Wire**: `GET /svc/topstories/v2/{section}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcTopstoriesV2JsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `Stories.GetTopStoriesBySectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stories.GetTopStoriesBySectionRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `section` | `path` | `Section` | no | `Section.Home` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Section` | `sectionSchema` | `src/models/section.ts` |
| `SvcTopstoriesV2JsonResponse` | `svcTopstoriesV2JsonResponseSchema` | `src/models/svc-topstories-v2-json-response.ts` |

