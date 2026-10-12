<!-- Generated file — do not edit; regenerated with the SDK. -->

# Archive — operations

Accessor: `client.archive` · Source: `src/resources/archive.ts` · 1 operation · Request and error types: namespace `Archive`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `the-new-york-times-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getArchiveByMonth

- **Signature**: `getArchiveByMonth(request: Archive.GetArchiveByMonthRequest, options?: RequestOptions): ApiPromise<SvcArchiveV1JsonResponse, Archive.GetArchiveByMonthError>`
- **Wire**: `GET /svc/archive/v1/{year}/{month}.json`
- **Auth**: `apikey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SvcArchiveV1JsonResponse`
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"`, an instance of `Archive.GetArchiveByMonthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"svcArchiveV1Json401Error1"` [401] `SvcArchiveV1Json401Error1` · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Archive.GetArchiveByMonthRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `year` | `path` | `number` | no | `2018` |
| `month` | `path` | `number` | no | `9` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SvcArchiveV1JsonResponse` | `svcArchiveV1JsonResponseSchema` | `src/models/svc-archive-v1-json-response.ts` |
| `SvcArchiveV1Json401Error1` | `svcArchiveV1Json401Error1Schema` | `src/models/svc-archive-v1-json401-error1.ts` |

