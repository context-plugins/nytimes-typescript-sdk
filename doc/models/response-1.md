
# Response 1

*This model accepts additional fields of type unknown.*

## Structure

`Response1`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `docs` | [`ArticleSearchArticle[] \| undefined`](../../doc/models/article-search-article.md) | Optional | - |
| `meta` | [`Meta1 \| undefined`](../../doc/models/meta-1.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Response1 } from 'nytimeslib';

const response1: Response1 = {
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

