
# Most Viewed Articles on Ny Times Com Response

*This model accepts additional fields of type unknown.*

## Structure

`MostViewedArticlesOnNyTimesComResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | API response status (e.g. OK). |
| `copyright` | `string \| undefined` | Optional | Copyright message. |
| `numResults` | `number \| undefined` | Optional | Number of articles in the results (e.g. 20). |
| `results` | [`ViewedArticle[] \| undefined`](../../doc/models/viewed-article.md) | Optional | Array of articles. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MostViewedArticlesOnNyTimesComResponse } from 'nytimeslib';

const mostViewedArticlesOnNyTimesComResponse: MostViewedArticlesOnNyTimesComResponse = {
  status: 'status2',
  copyright: 'copyright8',
  numResults: 236,
  results: [
    {
      url: 'url0',
      adxKeywords: 'adx_keywords2',
      column: 'column2',
      section: 'section0',
      byline: 'byline8',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      url: 'url0',
      adxKeywords: 'adx_keywords2',
      column: 'column2',
      section: 'section0',
      byline: 'byline8',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      url: 'url0',
      adxKeywords: 'adx_keywords2',
      column: 'column2',
      section: 'section0',
      byline: 'byline8',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

