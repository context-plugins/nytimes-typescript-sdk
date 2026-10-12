<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rss — operations

Accessor: `client.rss` · Source: `src/resources/rss.ts` · 1 operation · Request types: namespace `Rss`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `the-new-york-times-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSectionFeed

- **Signature**: `getSectionFeed(request: Rss.GetSectionFeedRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /services/xml/rss/nyt/{section}.xml`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `TheNewYorkTimesApIsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Rss.GetSectionFeedRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `section` | `path` | `Section1` | no | `Section1.HomePage` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Section1` | `section1Schema` | `src/models/section1.ts` |

