
# Returns an Array of Articles Response

*This model accepts additional fields of type unknown.*

## Structure

`ReturnsAnArrayOfArticlesResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `response` | [`Response1 \| undefined`](../../doc/models/response-1.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ReturnsAnArrayOfArticlesResponse } from 'nytimeslib';

const returnsAnArrayOfArticlesResponse: ReturnsAnArrayOfArticlesResponse = {
  status: 'status6',
  copyright: 'copyright2',
  response: {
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
    meta: {
      hits: 186,
      offset: 222,
      time: 60,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

