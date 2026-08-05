
# Returns an Array of Articles for a Given Month Response

*This model accepts additional fields of type unknown.*

## Structure

`ReturnsAnArrayOfArticlesForAGivenMonthResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `copyright` | `string \| undefined` | Optional | - |
| `response` | [`Response \| undefined`](../../doc/models/response.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ReturnsAnArrayOfArticlesForAGivenMonthResponse } from 'nytimeslib';

const returnsAnArrayOfArticlesForAGivenMonthResponse: ReturnsAnArrayOfArticlesForAGivenMonthResponse = {
  copyright: 'copyright8',
  response: {
    meta: {
      hits: 186,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    docs: [
      {
        webUrl: 'web_url8',
        snippet: 'snippet4',
        printPage: 'print_page2',
        printSection: 'print_section6',
        source: 'source8',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      {
        webUrl: 'web_url8',
        snippet: 'snippet4',
        printPage: 'print_page2',
        printSection: 'print_section6',
        source: 'source8',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      }
    ],
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

