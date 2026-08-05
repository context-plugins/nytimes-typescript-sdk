
# Article 2

*This model accepts additional fields of type unknown.*

## Structure

`Article2`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `section` | `string \| undefined` | Optional | - |
| `subsection` | `string \| undefined` | Optional | - |
| `title` | `string \| undefined` | Optional | - |
| `abstract` | `string \| undefined` | Optional | - |
| `url` | `string \| undefined` | Optional | - |
| `uri` | `string \| undefined` | Optional | - |
| `byline` | `string \| undefined` | Optional | - |
| `itemType` | `string \| undefined` | Optional | - |
| `updatedDate` | `string \| undefined` | Optional | - |
| `createdDate` | `string \| undefined` | Optional | - |
| `publishedDate` | `string \| undefined` | Optional | - |
| `materialTypeFacet` | `string \| undefined` | Optional | - |
| `kicker` | `string \| undefined` | Optional | - |
| `desFacet` | `string[] \| undefined` | Optional | - |
| `orgFacet` | `string[] \| undefined` | Optional | - |
| `perFacet` | `string[] \| undefined` | Optional | - |
| `geoFacet` | `string[] \| undefined` | Optional | - |
| `multimedia` | [`Multimedium[] \| undefined`](../../doc/models/multimedium.md) | Optional | - |
| `shortUrl` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Article2 } from 'nytimeslib';

const article2: Article2 = {
  section: 'section4',
  subsection: 'subsection8',
  title: 'title6',
  abstract: 'abstract2',
  url: 'url4',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

