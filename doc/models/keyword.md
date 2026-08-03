
# Keyword

*This model accepts additional fields of type unknown.*

## Structure

`Keyword`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `name` | `string \| undefined` | Optional | - |
| `value` | `string \| undefined` | Optional | - |
| `rank` | `number \| undefined` | Optional | - |
| `major` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Keyword } from 'nytimeslib';

const keyword: Keyword = {
  name: 'name6',
  value: 'value8',
  rank: 228,
  major: 'major0',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

