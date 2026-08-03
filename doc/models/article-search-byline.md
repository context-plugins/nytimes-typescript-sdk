
# Article Search Byline

*This model accepts additional fields of type unknown.*

## Structure

`ArticleSearchByline`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `original` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ArticleSearchByline } from 'nytimeslib';

const articleSearchByline: ArticleSearchByline = {
  original: 'original8',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

