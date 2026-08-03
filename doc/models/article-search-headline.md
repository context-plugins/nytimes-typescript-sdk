
# Article Search Headline

*This model accepts additional fields of type unknown.*

## Structure

`ArticleSearchHeadline`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `main` | `string \| undefined` | Optional | - |
| `kicker` | `string \| undefined` | Optional | - |
| `printHeadline` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ArticleSearchHeadline } from 'nytimeslib';

const articleSearchHeadline: ArticleSearchHeadline = {
  main: 'main4',
  kicker: 'kicker0',
  printHeadline: 'print_headline4',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

