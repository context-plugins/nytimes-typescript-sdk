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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchArticles();
  // TODO: Handle 'response' of type SvcSearchV2ArticlesearchJsonResponse
} catch (err) {
  if (err instanceof Search.SearchArticlesError && err.payload.kind === "error400") {
    // TODO: Handle 'err.payload' — the "error400" arm declares no body
  }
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
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Sort order |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcSearchV2ArticlesearchJsonResponse](src/models/svc-search-v2-articlesearch-json-response.ts)</code>

**OnError**: <code>[Search.SearchArticlesError](src/resources/search.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.archive.getArchiveByMonth();
  // TODO: Handle 'response' of type SvcArchiveV1JsonResponse
} catch (err) {
  if (err instanceof Archive.GetArchiveByMonthError && err.payload.kind === "svcArchiveV1Json401Error1") {
    // TODO: Handle 'err.payload.body' of type SvcArchiveV1Json401Error1
  }
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>year?</code> | <code>number</code> | Year: 1851-2019 |
| <code>month?</code> | <code>number</code> | Year: 1-12 |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcArchiveV1JsonResponse](src/models/svc-archive-v1-json-response.ts)</code>

**OnError**: <code>[Archive.GetArchiveByMonthError](src/resources/archive.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.stories.getTopStoriesBySection();
  // TODO: Handle 'response' of type SvcTopstoriesV2JsonResponse
} catch (err) {
  if (err instanceof Stories.GetTopStoriesBySectionError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>section?</code> | <code>[Section](src/models/section.ts)</code> | The section the story appears in. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcTopstoriesV2JsonResponse](src/models/svc-topstories-v2-json-response.ts)</code>

**OnError**: <code>[Stories.GetTopStoriesBySectionError](src/resources/stories.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostEmailedArticles();
  // TODO: Handle 'response' of type SvcMostpopularV2EmailedJsonResponse
} catch (err) {
  if (err instanceof MostPopular.GetMostEmailedArticlesError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcMostpopularV2EmailedJsonResponse](src/models/svc-mostpopular-v2-emailed-json-response.ts)</code>

**OnError**: <code>[MostPopular.GetMostEmailedArticlesError](src/resources/most-popular.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostSharedArticles();
  // TODO: Handle 'response' of type SvcMostpopularV2SharedJsonResponse
} catch (err) {
  if (err instanceof MostPopular.GetMostSharedArticlesError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcMostpopularV2SharedJsonResponse](src/models/svc-mostpopular-v2-shared-json-response.ts)</code>

**OnError**: <code>[MostPopular.GetMostSharedArticlesError](src/resources/most-popular.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostSharedArticlesByType();
  // TODO: Handle 'response' of type SvcMostpopularV2SharedJsonResponse
} catch (err) {
  if (err instanceof MostPopular.GetMostSharedArticlesByTypeError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days. |
| <code>shareType?</code> | <code>[ShareType](src/models/share-type.ts)</code> | Share type: facebook. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcMostpopularV2SharedJsonResponse](src/models/svc-mostpopular-v2-shared-json-response.ts)</code>

**OnError**: <code>[MostPopular.GetMostSharedArticlesByTypeError](src/resources/most-popular.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostPopular.getMostViewedArticles();
  // TODO: Handle 'response' of type SvcMostpopularV2ViewedJsonResponse
} catch (err) {
  if (err instanceof MostPopular.GetMostViewedArticlesError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>[Period](src/models/period.ts)</code> | Time period: 1, 7, or 30 days. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SvcMostpopularV2ViewedJsonResponse](src/models/svc-mostpopular-v2-viewed-json-response.ts)</code>

**OnError**: <code>[MostPopular.GetMostViewedArticlesError](src/resources/most-popular.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.books.getListsDateListJson({ date, list });
  // TODO: Handle 'response' of type ListResponse
} catch (err) {
  if (err instanceof Books.GetListsDateListJsonError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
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

**OnSuccess**: <code>[ListResponse](src/models/list-response.ts)</code>

**OnError**: <code>[Books.GetListsDateListJsonError](src/resources/books.ts)</code>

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

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.books.getListsOverviewJson();
  // TODO: Handle 'response' of type OverviewResponse
} catch (err) {
  if (err instanceof Books.GetListsOverviewJsonError && err.payload.kind === "error401") {
    // TODO: Handle 'err.payload' — the "error401" arm declares no body
  }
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

**OnSuccess**: <code>[OverviewResponse](src/models/overview-response.ts)</code>

**OnError**: <code>[Books.GetListsOverviewJsonError](src/resources/books.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Rss

> Source: [Rss](src/resources/rss.ts)

<details>
<summary><code>getSectionFeed(request: Rss.GetSectionFeedRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Given section name, return lists of articles ranked on the section front.


</dd>
</dl>

### Usage

<dl>
<dd>

```ts
try {
  await client.rss.getSectionFeed();
} catch (err) {
  // TODO: Handle 'err' of type ResponseError
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>section?</code> | <code>[Section1](src/models/section1.ts)</code> | Section name (Arts, Africa, Americas, ...). |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>undefined</code>

**OnError**: <code>[ResponseError](src/core/response-error.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

