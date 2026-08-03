
# Image

*This model accepts additional fields of type unknown.*

## Structure

`Image`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `url` | `string \| undefined` | Optional | - |
| `height` | `number \| undefined` | Optional | - |
| `width` | `number \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Image } from 'nytimeslib';

const image: Image = {
  url: 'url0',
  height: 120,
  width: 228,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

