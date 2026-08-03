
# Meta 1

*This model accepts additional fields of type unknown.*

## Structure

`Meta1`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `hits` | `number \| undefined` | Optional | - |
| `offset` | `number \| undefined` | Optional | - |
| `time` | `number \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Meta1 } from 'nytimeslib';

const meta1: Meta1 = {
  hits: 224,
  offset: 120,
  time: 162,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

