
# Media

*This model accepts additional fields of type unknown.*

## Structure

`Media`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `type` | `string \| undefined` | Optional | Asset type (e.g. image). |
| `subtype` | `string \| undefined` | Optional | Asset subtype (e.g. photo). |
| `caption` | `string \| undefined` | Optional | Media caption. |
| `copyright` | `string \| undefined` | Optional | Media credit. |
| `approvedForSyndication` | `boolean \| undefined` | Optional | Whether media is approved for syndication. |
| `mediaMetadata` | [`MediaMetadata[] \| undefined`](../../doc/models/media-metadata.md) | Optional | Media metadata (url, width, height, ...). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Media } from 'nytimeslib';

const media: Media = {
  type: 'type2',
  subtype: 'subtype4',
  caption: 'caption6',
  copyright: 'copyright0',
  approvedForSyndication: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

