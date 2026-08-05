
# Response

*This model accepts additional fields of type unknown.*

## Structure

`Response`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `meta` | [`Meta \| undefined`](../../doc/models/meta.md) | Optional | - |
| `docs` | [`Article[] \| undefined`](../../doc/models/article.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Response } from 'nytimeslib';

const response: Response = {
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
};
```

