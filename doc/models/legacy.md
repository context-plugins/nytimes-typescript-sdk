
# Legacy

*This model accepts additional fields of type unknown.*

## Structure

`Legacy`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `xlarge` | `string \| undefined` | Optional | - |
| `xlargewidth` | `number \| undefined` | Optional | - |
| `xlargeheight` | `number \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Legacy } from 'nytimeslib';

const legacy: Legacy = {
  xlarge: 'xlarge0',
  xlargewidth: 156,
  xlargeheight: 10,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

