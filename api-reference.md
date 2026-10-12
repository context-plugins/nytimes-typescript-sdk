# Reference

> Source: [TheNewYorkTimesApIsClient](src/client.ts)

## Search

> Source: [Search](src/resources/search.ts)

<details>
<summary><code>searchArticles(request: Search.SearchArticlesRequest, options?: RequestOptions): ApiPromise&lt;SvcSearchV2ArticlesearchJsonResponse, Search.SearchArticlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for NYT articles by keywords and filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchArticles();
  // TODO: Handle 'response' of type SvcSearchV2ArticlesearchJsonResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchArticlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.searchArticles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcSearchV2ArticlesearchJsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>beginDate?</code> | <code>string</code> | Begin date (e.g. 20120101) |
| <code>endDate?</code> | <code>string</code> | End date (e.g. 20121231) |
| <code>fq?</code> | <code>string</code> | Filter query |
| <code>page?</code> | <code>number</code> | Page number (0, 1, ...) |
| <code>q?</code> | <code>string</code> | Query |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Sort order<br>**Default**: "best" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.searchArticles(request)`

- **OnSuccess**: <code>[SvcSearchV2ArticlesearchJsonResponse](src/models/svc-search-v2-articlesearch-json-response.ts)</code>
- **OnError**: throws <code>[Search.SearchArticlesError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.searchArticles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcSearchV2ArticlesearchJsonResponse, Search.SearchArticlesError&gt;</code>, with `result.value` of type <code>[SvcSearchV2ArticlesearchJsonResponse](src/models/svc-search-v2-articlesearch-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Archive

> Source: [Archive](src/resources/archive.ts)

<details>
<summary><code>getArchiveByMonth(request: Archive.GetArchiveByMonthRequest, options?: RequestOptions): ApiPromise&lt;SvcArchiveV1JsonResponse, Archive.GetArchiveByMonthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pass in year and month and get back JSON with all articles for that month. The response can be big (~20 megabytes) and contain thousands of articles, depending on the year and month.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.archive.getArchiveByMonth({ year: 1, month: 1 });
  // TODO: Handle 'response' of type SvcArchiveV1JsonResponse
} catch (err) {
  // TODO: Handle 'err' of type Archive.GetArchiveByMonthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.archive.getArchiveByMonth({ year: 1, month: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcArchiveV1JsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>year?</code> | <code>number</code> | Year: 1851-2019<br>**Default**: 2018 |
| <code>month?</code> | <code>number</code> | Year: 1-12<br>**Default**: 9 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.archive.getArchiveByMonth(request)`

- **OnSuccess**: <code>[SvcArchiveV1JsonResponse](src/models/svc-archive-v1-json-response.ts)</code>
- **OnError**: throws <code>[Archive.GetArchiveByMonthError](src/resources/archive.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.archive.getArchiveByMonth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcArchiveV1JsonResponse, Archive.GetArchiveByMonthError&gt;</code>, with `result.value` of type <code>[SvcArchiveV1JsonResponse](src/models/svc-archive-v1-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Stories

> Source: [Stories](src/resources/stories.ts)

<details>
<summary><code>getTopStoriesBySection(request: Stories.GetTopStoriesBySectionRequest, options?: RequestOptions): ApiPromise&lt;SvcTopstoriesV2JsonResponse, Stories.GetTopStoriesBySectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The Top Stories API returns an array of articles currently on the specified section.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stories.getTopStoriesBySection({ section: Section.Arts });
  // TODO: Handle 'response' of type SvcTopstoriesV2JsonResponse
} catch (err) {
  // TODO: Handle 'err' of type Stories.GetTopStoriesBySectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stories.getTopStoriesBySection({ section: Section.Arts }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcTopstoriesV2JsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>section?</code> | <code>[Section](src/models/section.ts)</code> | The section the story appears in.<br>**Default**: "home" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stories.getTopStoriesBySection(request)`

- **OnSuccess**: <code>[SvcTopstoriesV2JsonResponse](src/models/svc-topstories-v2-json-response.ts)</code>
- **OnError**: throws <code>[Stories.GetTopStoriesBySectionError](src/resources/stories.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stories.getTopStoriesBySection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcTopstoriesV2JsonResponse, Stories.GetTopStoriesBySectionError&gt;</code>, with `result.value` of type <code>[SvcTopstoriesV2JsonResponse](src/models/svc-topstories-v2-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MostPopular

> Source: [MostPopular](src/resources/most-popular.ts)

<details>
<summary><code>getMostEmailedArticles(request: MostPopular.GetMostEmailedArticlesRequest, options?: RequestOptions): ApiPromise&lt;SvcMostpopularV2EmailedJsonResponse, MostPopular.GetMostEmailedArticlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of the most emailed articles on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostEmailedArticles({ period: Period._1 });
  // TODO: Handle 'response' of type SvcMostpopularV2EmailedJsonResponse
} catch (err) {
  // TODO: Handle 'err' of type MostPopular.GetMostEmailedArticlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mostPopular.getMostEmailedArticles({ period: Period._1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcMostpopularV2EmailedJsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days.<br>**Default**: 1 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mostPopular.getMostEmailedArticles(request)`

- **OnSuccess**: <code>[SvcMostpopularV2EmailedJsonResponse](src/models/svc-mostpopular-v2-emailed-json-response.ts)</code>
- **OnError**: throws <code>[MostPopular.GetMostEmailedArticlesError](src/resources/most-popular.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mostPopular.getMostEmailedArticles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcMostpopularV2EmailedJsonResponse, MostPopular.GetMostEmailedArticlesError&gt;</code>, with `result.value` of type <code>[SvcMostpopularV2EmailedJsonResponse](src/models/svc-mostpopular-v2-emailed-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMostSharedArticles(request: MostPopular.GetMostSharedArticlesRequest, options?: RequestOptions): ApiPromise&lt;SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of the most shared articles on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostSharedArticles({ period: Period._1 });
  // TODO: Handle 'response' of type SvcMostpopularV2SharedJsonResponse
} catch (err) {
  // TODO: Handle 'err' of type MostPopular.GetMostSharedArticlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mostPopular.getMostSharedArticles({ period: Period._1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcMostpopularV2SharedJsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days.<br>**Default**: 1 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mostPopular.getMostSharedArticles(request)`

- **OnSuccess**: <code>[SvcMostpopularV2SharedJsonResponse](src/models/svc-mostpopular-v2-shared-json-response.ts)</code>
- **OnError**: throws <code>[MostPopular.GetMostSharedArticlesError](src/resources/most-popular.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mostPopular.getMostSharedArticles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesError&gt;</code>, with `result.value` of type <code>[SvcMostpopularV2SharedJsonResponse](src/models/svc-mostpopular-v2-shared-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMostSharedArticlesByType(request: MostPopular.GetMostSharedArticlesByTypeRequest, options?: RequestOptions): ApiPromise&lt;SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesByTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of the most shared articles by share type on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostSharedArticlesByType({
    period: Period._1,
    shareType: ShareType.Facebook,
  });
  // TODO: Handle 'response' of type SvcMostpopularV2SharedJsonResponse
} catch (err) {
  // TODO: Handle 'err' of type MostPopular.GetMostSharedArticlesByTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mostPopular.getMostSharedArticlesByType({
  period: Period._1,
  shareType: ShareType.Facebook,
}).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcMostpopularV2SharedJsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days.<br>**Default**: 1 |
| <code>shareType?</code> | <code>[ShareType](src/models/share-type.ts)</code> | Share type: facebook.<br>**Default**: "facebook" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mostPopular.getMostSharedArticlesByType(request)`

- **OnSuccess**: <code>[SvcMostpopularV2SharedJsonResponse](src/models/svc-mostpopular-v2-shared-json-response.ts)</code>
- **OnError**: throws <code>[MostPopular.GetMostSharedArticlesByTypeError](src/resources/most-popular.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mostPopular.getMostSharedArticlesByType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesByTypeError&gt;</code>, with `result.value` of type <code>[SvcMostpopularV2SharedJsonResponse](src/models/svc-mostpopular-v2-shared-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMostViewedArticles(request: MostPopular.GetMostViewedArticlesRequest, options?: RequestOptions): ApiPromise&lt;SvcMostpopularV2ViewedJsonResponse, MostPopular.GetMostViewedArticlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of the most viewed articles on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostViewedArticles({ period: Period._1 });
  // TODO: Handle 'response' of type SvcMostpopularV2ViewedJsonResponse
} catch (err) {
  // TODO: Handle 'err' of type MostPopular.GetMostViewedArticlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mostPopular.getMostViewedArticles({ period: Period._1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SvcMostpopularV2ViewedJsonResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days.<br>**Default**: 1 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mostPopular.getMostViewedArticles(request)`

- **OnSuccess**: <code>[SvcMostpopularV2ViewedJsonResponse](src/models/svc-mostpopular-v2-viewed-json-response.ts)</code>
- **OnError**: throws <code>[MostPopular.GetMostViewedArticlesError](src/resources/most-popular.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mostPopular.getMostViewedArticles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SvcMostpopularV2ViewedJsonResponse, MostPopular.GetMostViewedArticlesError&gt;</code>, with `result.value` of type <code>[SvcMostpopularV2ViewedJsonResponse](src/models/svc-mostpopular-v2-viewed-json-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Books

> Source: [Books](src/resources/books.ts)

<details>
<summary><code>getListsDateListJson(request: Books.GetListsDateListJsonRequest, options?: RequestOptions): ApiPromise&lt;ListResponse, Books.GetListsDateListJsonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Best Sellers data for a given list name and date.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.books.getListsDateListJson({
    date: "some example string",
    list: "some example string",
  });
  // TODO: Handle 'response' of type ListResponse
} catch (err) {
  // TODO: Handle 'err' of type Books.GetListsDateListJsonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.books.getListsDateListJson({
  date: "some example string",
  list: "some example string",
}).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>date</code> | <code>string</code> | YYYY-MM-DD or "current"<br><br>The date the best sellers list was in the print [The New York Times Book Review](https://www.nytimes.com/section/books/review).  Use "current" to get latest list. |
| <code>list</code> | <code>string</code> | Name of the Best Sellers List (e.g. hardcover-fiction). You can get the  list of names from the /lists/overview.json service. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.books.getListsDateListJson(request)`

- **OnSuccess**: <code>[ListResponse](src/models/list-response.ts)</code>
- **OnError**: throws <code>[Books.GetListsDateListJsonError](src/resources/books.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.books.getListsDateListJson(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResponse, Books.GetListsDateListJsonError&gt;</code>, with `result.value` of type <code>[ListResponse](src/models/list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListsOverviewJson(request: Books.GetListsOverviewJsonRequest, options?: RequestOptions): ApiPromise&lt;OverviewResponse, Books.GetListsOverviewJsonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all books for all the Best Sellers lists for specified print date.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.books.getListsOverviewJson();
  // TODO: Handle 'response' of type OverviewResponse
} catch (err) {
  // TODO: Handle 'err' of type Books.GetListsOverviewJsonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.books.getListsOverviewJson().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OverviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>publishedDate?</code> | <code>string</code> | YYYY-MM-DD<br><br>The overview published date when the list was or will be in the print [The New York Times Book Review](https://www.nytimes.com/section/books/review). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.books.getListsOverviewJson(request)`

- **OnSuccess**: <code>[OverviewResponse](src/models/overview-response.ts)</code>
- **OnError**: throws <code>[Books.GetListsOverviewJsonError](src/resources/books.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.books.getListsOverviewJson(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OverviewResponse, Books.GetListsOverviewJsonError&gt;</code>, with `result.value` of type <code>[OverviewResponse](src/models/overview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rss

> Source: [Rss](src/resources/rss.ts)

<details>
<summary><code>getSectionFeed(request: Rss.GetSectionFeedRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given section name, return lists of articles ranked on the section front.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rss.getSectionFeed({ section: Section1.Africa });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rss.getSectionFeed({ section: Section1.Africa }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>section?</code> | <code>[Section1](src/models/section1.ts)</code> | Section name (Arts, Africa, Americas, ...).<br>**Default**: "HomePage" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rss.getSectionFeed(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.rss.getSectionFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[TheNewYorkTimesApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

