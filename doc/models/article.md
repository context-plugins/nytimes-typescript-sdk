
# Article

*This model accepts additional fields of type unknown.*

## Structure

`Article`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `webUrl` | `string \| undefined` | Optional | Article URL. |
| `snippet` | `string \| undefined` | Optional | - |
| `printPage` | `string \| undefined` | Optional | Page in print (e.g. "1"). Empty string when not applicable. |
| `printSection` | `string \| undefined` | Optional | Section in print (e.g. A). |
| `source` | `string \| undefined` | Optional | - |
| `multimedia` | [`Multimedia[] \| undefined`](../../doc/models/multimedia.md) | Optional | - |
| `headline` | [`Headline \| undefined`](../../doc/models/headline.md) | Optional | - |
| `keywords` | [`Keyword[] \| undefined`](../../doc/models/keyword.md) | Optional | - |
| `pubDate` | `string \| undefined` | Optional | Publication date. |
| `documentType` | `string \| undefined` | Optional | Document type (article, multimedia). |
| `newsDesk` | `string \| undefined` | Optional | Desk in the newsroom that worked on the story (Foreign, Metro, Sports, ...). |
| `sectionName` | `string \| undefined` | Optional | Section that the article appeared in (New York, Sports, World, ...). |
| `byline` | [`Byline \| undefined`](../../doc/models/byline.md) | Optional | - |
| `typeOfMaterial` | `string \| undefined` | Optional | Type of asset (Correction, News, Op-Ed, Review, Video, ...). |
| `id` | `string \| undefined` | Optional | - |
| `wordCount` | `number \| undefined` | Optional | Number of words in the article. |
| `uri` | `string \| undefined` | Optional | Uniquely identifies an asset. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Article } from 'nytimeslib';

const article: Article = {
  webUrl: 'web_url8',
  snippet: 'snippet6',
  printPage: 'print_page8',
  printSection: 'print_section4',
  source: 'source2',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

