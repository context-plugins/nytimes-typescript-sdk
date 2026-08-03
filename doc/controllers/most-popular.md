# Most Popular

```ts
const mostPopularApi = new MostPopularApi(client);
```

## Class Name

`MostPopularApi`

## Methods

* [Most Emailed Articles on NY Times Com](../../doc/controllers/most-popular.md#most-emailed-articles-on-ny-times-com)
* [Most Shared Articles on NY Times Com](../../doc/controllers/most-popular.md#most-shared-articles-on-ny-times-com)
* [Most Shared Articles on NY Times Com of Specified Share Type](../../doc/controllers/most-popular.md#most-shared-articles-on-ny-times-com-of-specified-share-type)
* [Most Viewed Articles on NY Times Com](../../doc/controllers/most-popular.md#most-viewed-articles-on-ny-times-com)


# Most Emailed Articles on NY Times Com

Returns an array of the most emailed articles on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).

```ts
async mostEmailedArticlesOnNyTimesCom(
  period: Period,
  requestOptions?: RequestOptions
): Promise<ApiResponse<MostEmailedArticlesOnNyTimesComResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `period` | [`Period`](../../doc/models/period.md) | Template, Required | Time period: 1, 7, or 30 days. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`MostEmailedArticlesOnNyTimesComResponse`](../../doc/models/most-emailed-articles-on-ny-times-com-response.md).

## Example Usage

```ts
const period = Period.Enum1;

try {
  const response = await mostPopularApi.mostEmailedArticlesOnNyTimesCom(period);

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
| 401 | Unauthorized request. Make sure api-key is set. | `ApiError` |
| 429 | Too many requests. You reached your per minute or per day rate limit. | `ApiError` |


# Most Shared Articles on NY Times Com

Returns an array of the most shared articles on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).

```ts
async mostSharedArticlesOnNyTimesCom(
  period: Period,
  requestOptions?: RequestOptions
): Promise<ApiResponse<MostSharedArticlesOnNyTimesComResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `period` | [`Period`](../../doc/models/period.md) | Template, Required | Time period: 1, 7, or 30 days. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`MostSharedArticlesOnNyTimesComResponse`](../../doc/models/most-shared-articles-on-ny-times-com-response.md).

## Example Usage

```ts
const period = Period.Enum1;

try {
  const response = await mostPopularApi.mostSharedArticlesOnNyTimesCom(period);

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


# Most Shared Articles on NY Times Com of Specified Share Type

Returns an array of the most shared articles by share type on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).

```ts
async mostSharedArticlesOnNyTimesComOfSpecifiedShareType(
  period: Period,
  requestOptions?: RequestOptions
): Promise<
ApiResponse<MostSharedArticlesOnNyTimesComOfSpecifiedShareTypeResponse>
>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `period` | [`Period`](../../doc/models/period.md) | Template, Required | Time period: 1, 7, or 30 days. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`MostSharedArticlesOnNyTimesComOfSpecifiedShareTypeResponse`](../../doc/models/most-shared-articles-on-ny-times-com-of-specified-share-type-response.md).

## Example Usage

```ts
const period = Period.Enum1;

try {
  const response = await mostPopularApi.mostSharedArticlesOnNyTimesComOfSpecifiedShareType(period);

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


# Most Viewed Articles on NY Times Com

Returns an array of the most viewed articles on NYTimes.com for specified period of time (1 day, 7 days, or 30 days).

```ts
async mostViewedArticlesOnNyTimesCom(
  period: Period,
  requestOptions?: RequestOptions
): Promise<ApiResponse<MostViewedArticlesOnNyTimesComResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `period` | [`Period`](../../doc/models/period.md) | Template, Required | Time period: 1, 7, or 30 days. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`MostViewedArticlesOnNyTimesComResponse`](../../doc/models/most-viewed-articles-on-ny-times-com-response.md).

## Example Usage

```ts
const period = Period.Enum1;

try {
  const response = await mostPopularApi.mostViewedArticlesOnNyTimesCom(period);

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

