
# Multimedia

*This model accepts additional fields of type unknown.*

## Structure

`Multimedia`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `rank` | `number \| undefined` | Optional | - |
| `subtype` | `string \| undefined` | Optional | - |
| `caption` | `string \| undefined` | Optional | - |
| `credit` | `string \| undefined` | Optional | - |
| `type` | `string \| undefined` | Optional | - |
| `url` | `string \| undefined` | Optional | - |
| `height` | `number \| undefined` | Optional | - |
| `width` | `number \| undefined` | Optional | - |
| `legacy` | [`Legacy \| undefined`](../../doc/models/legacy.md) | Optional | - |
| `cropName` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Multimedia } from 'nytimeslib';

const multimedia: Multimedia = {
  rank: 38,
  subtype: 'subtype6',
  caption: 'caption8',
  credit: 'credit2',
  type: 'type6',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

