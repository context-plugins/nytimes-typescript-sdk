# Archive

```ts
const archiveApi = new ArchiveApi(client);
```

## Class Name

`ArchiveApi`


# Returns an Array of Articles for a Given Month

Pass in year and month and get back JSON with all articles for that month. The response can be big (~20 megabytes) and contain thousands of articles, depending on the year and month.

```ts
async returnsAnArrayOfArticlesForAGivenMonth(
  year: number,
  month: number,
  requestOptions?: RequestOptions
): Promise<ApiResponse<ReturnsAnArrayOfArticlesForAGivenMonthResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `year` | `number` | Template, Required | Year: 1851-2019 |
| `month` | `number` | Template, Required | Year: 1-12 |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: An array of articles.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`ReturnsAnArrayOfArticlesForAGivenMonthResponse`](../../doc/models/returns-an-array-of-articles-for-a-given-month-response.md).

## Example Usage

```ts
const year = 2018;

const month = 9;

try {
  const response = await archiveApi.returnsAnArrayOfArticlesForAGivenMonth(
    year,
    month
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
    if (error instanceof ReturnsAnArrayOfArticlesForAGivenMonthExceptionError) {
      console.log(error.result);
    }
  }
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized request, check api-key is set. | [`ReturnsAnArrayOfArticlesForAGivenMonthExceptionError`](../../doc/models/returns-an-array-of-articles-for-a-given-month-exception-error.md) |
| 429 | Too many requests.  You reached your per minute or per day rate limit. | `ApiError` |

