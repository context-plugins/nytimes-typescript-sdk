# Search

```ts
const searchApi = new SearchApi(client);
```

## Class Name

`SearchApi`

## Methods

* [Returns an Array of Articles](../../doc/controllers/search.md#returns-an-array-of-articles)
* [Returns an Array of Articles 1](../../doc/controllers/search.md#returns-an-array-of-articles-1)


# Returns an Array of Articles

Search for NYT articles by keywords and filters.

```ts
async returnsAnArrayOfArticles(
  beginDate?: string,
  endDate?: string,
  fq?: string,
  page?: number,
  q?: string,
  sort?: Sort,
  requestOptions?: RequestOptions
): Promise<ApiResponse<ReturnsAnArrayOfArticlesResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `beginDate` | `string \| undefined` | Query, Optional | Begin date (e.g. 20120101)<br><br>**Constraints**: *Pattern*: `^\d{8}$` |
| `endDate` | `string \| undefined` | Query, Optional | End date (e.g. 20121231)<br><br>**Constraints**: *Pattern*: `^\d{8}$` |
| `fq` | `string \| undefined` | Query, Optional | Filter query |
| `page` | `number \| undefined` | Query, Optional | Page number (0, 1, ...)<br><br>**Constraints**: `>= 0`, `<= 100` |
| `q` | `string \| undefined` | Query, Optional | Query |
| `sort` | [`Sort \| undefined`](../../doc/models/sort.md) | Query, Optional | Sort order<br><br>**Default**: `Sort.Best` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`ReturnsAnArrayOfArticlesResponse`](../../doc/models/returns-an-array-of-articles-response.md).

## Example Usage

```ts
const sort = Sort.Best;

try {
  const response = await searchApi.returnsAnArrayOfArticles(
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    sort
  );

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
| 400 | Bad request. Check your query parameters. | `ApiError` |
| 401 | Unauthorized request. Make sure api-key is set. | `ApiError` |
| 429 | Too many requests. You reached your per minute or per day rate limit. | `ApiError` |


# Returns an Array of Articles 1

Search for NYT articles by keywords and filters.

```ts
async returnsAnArrayOfArticles1(
  beginDate?: string,
  endDate?: string,
  fq?: string,
  page?: number,
  q?: string,
  sort?: Sort,
  requestOptions?: RequestOptions
): Promise<ApiResponse<ReturnsAnArrayOfArticlesResponse1>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `beginDate` | `string \| undefined` | Query, Optional | Begin date (e.g. 20120101)<br><br>**Constraints**: *Pattern*: `^\d{8}$` |
| `endDate` | `string \| undefined` | Query, Optional | End date (e.g. 20121231)<br><br>**Constraints**: *Pattern*: `^\d{8}$` |
| `fq` | `string \| undefined` | Query, Optional | Filter query |
| `page` | `number \| undefined` | Query, Optional | Page number (0, 1, ...)<br><br>**Constraints**: `>= 0`, `<= 100` |
| `q` | `string \| undefined` | Query, Optional | Query |
| `sort` | [`Sort \| undefined`](../../doc/models/sort.md) | Query, Optional | Sort order<br><br>**Default**: `Sort.Best` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`ReturnsAnArrayOfArticlesResponse1`](../../doc/models/returns-an-array-of-articles-response-1.md).

## Example Usage

```ts
const sort = Sort.Best;

try {
  const response = await searchApi.returnsAnArrayOfArticles1(
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    sort
  );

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
| 400 | Bad request. Check your query parameters. | `ApiError` |
| 401 | Unauthorized request. Make sure api-key is set. | `ApiError` |
| 429 | Too many requests. You reached your per minute or per day rate limit. | `ApiError` |

