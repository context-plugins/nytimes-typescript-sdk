
# Channel

*This model accepts additional fields of type unknown.*

## Structure

`Channel`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `atomLink` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `description` | `string \| undefined` | Optional | - |
| `image` | [`Image1 \| undefined`](../../doc/models/image-1.md) | Optional | - |
| `item` | [`Item[] \| undefined`](../../doc/models/item.md) | Optional | - |
| `language` | `string \| undefined` | Optional | - |
| `lastBuildDate` | `string \| undefined` | Optional | - |
| `link` | `string \| undefined` | Optional | - |
| `title` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Channel } from 'nytimeslib';

const channel: Channel = {
  atomLink: 'atom:link0',
  copyright: 'copyright2',
  description: 'description4',
  image: {
    link: 'link6',
    title: 'title2',
    url: 'url0',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  item: [
    {
      atomLink: 'atom:link8',
      category: 'category0',
      description: 'description2',
      dcCreator: 'dc:creator2',
      guid: 'guid6',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      atomLink: 'atom:link8',
      category: 'category0',
      description: 'description2',
      dcCreator: 'dc:creator2',
      guid: 'guid6',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      atomLink: 'atom:link8',
      category: 'category0',
      description: 'description2',
      dcCreator: 'dc:creator2',
      guid: 'guid6',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

