
# Headline

*This model accepts additional fields of type unknown.*

## Structure

`Headline`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `main` | `string \| undefined` | Optional | - |
| `kicker` | `string \| undefined` | Optional | - |
| `contentKicker` | `string \| undefined` | Optional | - |
| `printHeadline` | `string \| undefined` | Optional | - |
| `name` | `string \| undefined` | Optional | - |
| `seo` | `string \| undefined` | Optional | - |
| `sub` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Headline } from 'nytimeslib';

const headline: Headline = {
  main: 'main4',
  kicker: 'kicker8',
  contentKicker: 'content_kicker4',
  printHeadline: 'print_headline4',
  name: 'name0',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

