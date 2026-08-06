
# Article 1

*This model accepts additional fields of type unknown.*

## Structure

`Article1`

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
import { Article1 } from 'nytimeslib';

const article1: Article1 = {
  section: 'section0',
  subsection: 'subsection8',
  title: 'title2',
  abstract: 'abstract8',
  url: 'url0',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

