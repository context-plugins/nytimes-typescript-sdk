# Stories

```ts
const storiesApi = new StoriesApi(client);
```

## Class Name

`StoriesApi`


# Top Stories

The Top Stories API returns an array of articles currently on the specified section.

```ts
async topStories(
  section: Section1,
  requestOptions?: RequestOptions
): Promise<ApiResponse<TopStoriesResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `section` | [`Section1`](../../doc/models/section-1.md) | Template, Required | The section the story appears in. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`TopStoriesResponse`](../../doc/models/top-stories-response.md).

## Example Usage

```ts
const section = Section1.Home;

try {
  const response = await storiesApi.topStories(section);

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

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized request.  Make sure api-key is set. | `ApiError` |
| 429 | Too many requests.  You reached your per minute or per day rate limit. | `ApiError` |

