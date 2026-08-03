
# Most Shared Articles on Ny Times Com Response

*This model accepts additional fields of type unknown.*

## Structure

`MostSharedArticlesOnNyTimesComResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | API response status (e.g. OK). |
| `copyright` | `string \| undefined` | Optional | Copyright message. |
| `numResults` | `number \| undefined` | Optional | Number of articles in the results (e.g. 20). |
| `results` | [`SharedArticle[] \| undefined`](../../doc/models/shared-article.md) | Optional | Array of articles. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MostSharedArticlesOnNyTimesComResponse } from 'nytimeslib';

const mostSharedArticlesOnNyTimesComResponse: MostSharedArticlesOnNyTimesComResponse = {
  status: 'status0',
  copyright: 'copyright6',
  numResults: 72,
  results: [
    {
      url: 'url0',
      adxKeywords: 'adx_keywords2',
      subsection: 'subsection2',
      column: 'column2',
      etaId: 192,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      url: 'url0',
      adxKeywords: 'adx_keywords2',
      subsection: 'subsection2',
      column: 'column2',
      etaId: 192,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      url: 'url0',
      adxKeywords: 'adx_keywords2',
      subsection: 'subsection2',
      column: 'column2',
      etaId: 192,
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

