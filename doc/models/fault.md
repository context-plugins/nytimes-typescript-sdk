
# Fault

*This model accepts additional fields of type unknown.*

## Structure

`Fault`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `faultstring` | `string \| undefined` | Optional | - |
| `detail` | [`Detail \| undefined`](../../doc/models/detail.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Fault } from 'nytimeslib';

const fault: Fault = {
  faultstring: 'faultstring2',
  detail: {
    errorcode: 'errorcode6',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

