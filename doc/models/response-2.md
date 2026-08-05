
# Response 2

*This model accepts additional fields of type unknown.*

## Structure

`Response2`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `docs` | [`ArticleSearchArticle1[] \| undefined`](../../doc/models/article-search-article-1.md) | Optional | - |
| `meta` | [`Meta1 \| undefined`](../../doc/models/meta-1.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Response2 } from 'nytimeslib';

const response2: Response2 = {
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
};
```

