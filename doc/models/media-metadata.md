
# Media Metadata

*This model accepts additional fields of type unknown.*

## Structure

`MediaMetadata`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `url` | `string \| undefined` | Optional | Image's URL. |
| `format` | `string \| undefined` | Optional | Image's crop name. |
| `height` | `number \| undefined` | Optional | Image's height (e.g. 293). |
| `width` | `number \| undefined` | Optional | Image's width (e.g. 440). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MediaMetadata } from 'nytimeslib';

const mediaMetadata: MediaMetadata = {
  url: 'url0',
  format: 'format2',
  height: 126,
  width: 22,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

