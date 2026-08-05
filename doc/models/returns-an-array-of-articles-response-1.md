
# Returns an Array of Articles Response 1

*This model accepts additional fields of type unknown.*

## Structure

`ReturnsAnArrayOfArticlesResponse1`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `response` | [`Response2 \| undefined`](../../doc/models/response-2.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ReturnsAnArrayOfArticlesResponse1 } from 'nytimeslib';

const returnsAnArrayOfArticlesResponse1: ReturnsAnArrayOfArticlesResponse1 = {
  status: 'status2',
  copyright: 'copyright8',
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

