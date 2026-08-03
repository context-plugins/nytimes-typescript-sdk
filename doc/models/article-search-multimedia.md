
# Article Search Multimedia

*This model accepts additional fields of type unknown.*

## Structure

`ArticleSearchMultimedia`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `caption` | `string \| undefined` | Optional | - |
| `credit` | `string \| undefined` | Optional | - |
| `mDefault` | [`Image \| undefined`](../../doc/models/image.md) | Optional | - |
| `thumbnail` | [`Image \| undefined`](../../doc/models/image.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ArticleSearchMultimedia } from 'nytimeslib';

const articleSearchMultimedia: ArticleSearchMultimedia = {
  caption: 'caption8',
  credit: 'credit2',
  mDefault: {
    url: 'url4',
    height: 236,
    width: 168,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  thumbnail: {
    url: 'url0',
    height: 146,
    width: 2,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

