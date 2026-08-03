
# Most Shared Articles on Ny Times Com of Specified Share Type Response

*This model accepts additional fields of type unknown.*

## Structure

`MostSharedArticlesOnNyTimesComOfSpecifiedShareTypeResponse`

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
import {
  MostSharedArticlesOnNyTimesComOfSpecifiedShareTypeResponse,
} from 'nytimeslib';

const mostSharedArticlesOnNyTimesComOfSpecifiedShareTypeResponse: MostSharedArticlesOnNyTimesComOfSpecifiedShareTypeResponse = {
  status: 'status4',
  copyright: 'copyright8',
  numResults: 106,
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
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

