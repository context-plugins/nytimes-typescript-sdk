# API

```ts
const api = new Api(client);
```

## Class Name

`Api`

## Methods

* [GET Lists-Date-List-Json](../../doc/controllers/api.md#get-lists-date-list-json)
* [GET Lists-Overview-Json](../../doc/controllers/api.md#get-lists-overview-json)


# GET Lists-Date-List-Json

Get Best Sellers data for a given list name and date.

```ts
async getListsDateListJson(
  date: string,
  list: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<ListResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `date` | `string` | Template, Required | YYYY-MM-DD or "current"<br><br>The date the best sellers list was in the print [The New York Times Book Review](https://www.nytimes.com/section/books/review).  Use "current" to get latest list.<br><br>**Constraints**: *Pattern*: `^(\d{4}-\d{2}-\d{2}\|current)$` |
| `list` | `string` | Template, Required | Name of the Best Sellers List (e.g. hardcover-fiction). You can get the  list of names from the /lists/overview.json service. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Best Sellers list books.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`ListResponse`](../../doc/models/list-response.md).

## Example Usage

```ts
const date = 'date4';

const list = 'list2';

try {
  const response = await api.getListsDateListJson(
    date,
    list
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

## Example Response *(as JSON)*

```json
{
  "status": "OK",
  "copyright": "Copyright (c) 2025 The New York Times Company. All Rights Reserved.",
  "num_results": 15,
  "results": {
    "list_name": "Hardcover Fiction",
    "list_name_encoded": "hardcover-fiction",
    "display_name": "Hardcover Fiction",
    "bestsellers_date": "2025-05-04",
    "previous_published_date": "2025-05-11",
    "published_date": "2025-05-18",
    "next_published_date": "2025-05-25",
    "normal_list_ends_at": 15,
    "updated": "WEEKLY",
    "books": [
      {
        "rank": 1,
        "rank_last_week": 1,
        "weeks_on_list": 2,
        "asterisk": 0,
        "dagger": 0,
        "primary_isbn13": "9780593441299",
        "publisher": "Berkley",
        "description": "A writer looking for her big break competes against a Pulitzer winner to tell the story of an octogenarian with a storied past.",
        "title": "Great Big Beautiful Life",
        "author": "Emily Henry",
        "contributor": "Emily Henry",
        "contributor_note": "",
        "book_image": "https://static01.nyt.com/bestsellers/images/9780593441299.jpg",
        "amazon_product_url": "https://www.amazon.com/dp/059344129X?tag=thenewyorktim-20",
        "age_group": "",
        "book_review_link": "",
        "sunday_review_link": ""
      }
    ],
    "corrections": []
  }
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized request. Make sure api-key is set. | `ApiError` |
| 429 | Too many requests. You reached your per minute or per day rate limit. | `ApiError` |


# GET Lists-Overview-Json

Get all books for all the Best Sellers lists for specified print date.

```ts
async getListsOverviewJson(
  publishedDate?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<OverviewResponse>>
```

## Authentication

This endpoint requires [apikey](../../doc/auth/custom-query-parameter.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `publishedDate` | `string \| undefined` | Query, Optional | YYYY-MM-DD<br><br>The overview published date when the list was or will be in the print [The New York Times Book Review](https://www.nytimes.com/section/books/review).<br><br>**Constraints**: *Pattern*: `^\d{4}-\d{2}-\d{2}$` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Overview of Best Sellers lists.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`OverviewResponse`](../../doc/models/overview-response.md).

## Example Usage

```ts
try {
  const response = await api.getListsOverviewJson();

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

## Example Response *(as JSON)*

```json
{
  "status": "OK",
  "copyright": "Copyright (c) 2025 The New York Times Company. All Rights Reserved.",
  "num_results": 250,
  "results": {
    "bestsellers_date": "2025-05-04",
    "previous_published_date": "2025-05-11",
    "published_date": "2025-05-18",
    "next_published_date": "2025-05-25",
    "lists": [
      {
        "list_id": 1,
        "list_name": "Hardcover Fiction",
        "list_name_encoded": "hardcover-fiction",
        "display_name": "Hardcover Fiction",
        "updated": "WEEKLY",
        "books": [
          {
            "rank": 1,
            "rank_last_week": 1,
            "weeks_on_list": 2,
            "asterisk": 0,
            "dagger": 0,
            "primary_isbn13": "9780593441299",
            "publisher": "Berkley",
            "description": "A writer looking for her big break competes against a Pulitzer winner to tell the story of an octogenarian with a storied past.",
            "title": "Great Big Beautiful Life",
            "author": "Emily Henry",
            "contributor": "Emily Henry",
            "contributor_note": "",
            "book_image": "https://static01.nyt.com/bestsellers/images/9780593441299.jpg",
            "amazon_product_url": "https://www.amazon.com/dp/059344129X?tag=thenewyorktim-20",
            "age_group": "",
            "book_review_link": "",
            "sunday_review_link": ""
          }
        ]
      }
    ]
  }
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized request. Make sure api-key is set. | `ApiError` |
| 429 | Too many requests. You reached your per minute or per day rate limit. | `ApiError` |

