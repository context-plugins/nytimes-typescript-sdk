
# Item

*This model accepts additional fields of type unknown.*

## Structure

`Item`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `atomLink` | `string \| undefined` | Optional | - |
| `category` | `string \| undefined` | Optional | - |
| `description` | `string \| undefined` | Optional | - |
| `dcCreator` | `string \| undefined` | Optional | - |
| `guid` | `string \| undefined` | Optional | - |
| `link` | `string \| undefined` | Optional | - |
| `mediaContent` | `string \| undefined` | Optional | - |
| `mediaCredit` | `string \| undefined` | Optional | - |
| `mediaDescription` | `string \| undefined` | Optional | - |
| `pubDate` | `string \| undefined` | Optional | - |
| `title` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Item } from 'nytimeslib';

const item: Item = {
  atomLink: 'atom:link8',
  category: 'category0',
  description: 'description2',
  dcCreator: 'dc:creator2',
  guid: 'guid6',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

