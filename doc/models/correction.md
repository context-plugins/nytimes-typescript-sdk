
# Correction

*This model accepts additional fields of type unknown.*

## Structure

`Correction`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `text` | `string \| undefined` | Optional | - |
| `correctionDate` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Correction } from 'nytimeslib';

const correction: Correction = {
  text: 'text8',
  correctionDate: 'correction_date8',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

