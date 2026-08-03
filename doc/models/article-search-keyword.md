
# Article Search Keyword

*This model accepts additional fields of type unknown.*

## Structure

`ArticleSearchKeyword`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `name` | `string \| undefined` | Optional | - |
| `value` | `string \| undefined` | Optional | - |
| `rank` | `number \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ArticleSearchKeyword } from 'nytimeslib';

const articleSearchKeyword: ArticleSearchKeyword = {
  name: 'name6',
  value: 'value8',
  rank: 80,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

