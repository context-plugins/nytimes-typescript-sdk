
# Multimedium

*This model accepts additional fields of type unknown.*

## Structure

`Multimedium`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `url` | `string \| undefined` | Optional | - |
| `format` | `string \| undefined` | Optional | - |
| `height` | `number \| undefined` | Optional | - |
| `width` | `number \| undefined` | Optional | - |
| `type` | `string \| undefined` | Optional | - |
| `subtype` | `string \| undefined` | Optional | - |
| `caption` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Multimedium } from 'nytimeslib';

const multimedium: Multimedium = {
  url: 'url2',
  format: 'format4',
  height: 6,
  width: 114,
  type: 'type8',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

