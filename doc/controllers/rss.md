# RSS

```ts
const rssApi = new RssApi(client);
```

## Class Name

`RssApi`


# Returns a List of Articles for a Given Section

Given section name, return lists of articles ranked on the section front.

:information_source: **Note** This endpoint does not require authentication.

```ts
async returnsAListOfArticlesForAGivenSection(
  section: Section,
  requestOptions?: RequestOptions
): Promise<ApiResponse<ReturnsAListOfArticlesForAGivenSectionResponse>>
```

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `section` | [`Section`](../../doc/models/section.md) | Template, Required | Section name (Arts, Africa, Americas, ...). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: A list of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`ReturnsAListOfArticlesForAGivenSectionResponse`](../../doc/models/returns-a-list-of-articles-for-a-given-section-response.md).

## Example Usage

```ts
const section = Section.HomePage;

try {
  const response = await rssApi.returnsAListOfArticlesForAGivenSection(section);

  // Extracting fully parsed response body.
  console.log(response.result);

  // Extracting response status code.
  console.log(response.statusCode);
  // Extracting response headers.
  console.log(response.headers);
  // Extracting response body of type `string | Stream`
  console.log(response.body);
} catch (error) {
  if (error instanceof ApiError) {
    // Extracting response error status code.
    console.log(error.statusCode);
    // Extracting response error headers.
    console.log(error.headers);
    // Extracting response error body of type `string | Stream`.
    console.log(error.body);
  }
}
```

