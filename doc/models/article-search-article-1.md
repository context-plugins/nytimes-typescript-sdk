
# Article Search Article 1

*This model accepts additional fields of type unknown.*

## Structure

`ArticleSearchArticle1`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `webUrl` | `string \| undefined` | Optional | Article URL. |
| `snippet` | `string \| undefined` | Optional | - |
| `printPage` | `string \| undefined` | Optional | Page in print (e.g. "1"). Empty string when not applicable. |
| `printSection` | `string \| undefined` | Optional | Section in print (e.g. A). |
| `source` | `string \| undefined` | Optional | - |
| `multimedia` | [`ArticleSearchMultimedia \| undefined`](../../doc/models/article-search-multimedia.md) | Optional | - |
| `headline` | [`ArticleSearchHeadline \| undefined`](../../doc/models/article-search-headline.md) | Optional | - |
| `keywords` | [`ArticleSearchKeyword[] \| undefined`](../../doc/models/article-search-keyword.md) | Optional | - |
| `pubDate` | `string \| undefined` | Optional | Publication date. |
| `documentType` | `string \| undefined` | Optional | Document type (article, multimedia). |
| `desk` | `string \| undefined` | Optional | Desk in the newsroom that worked on the story (Business, Foreign, Metro, ...). |
| `sectionName` | `string \| undefined` | Optional | Section that the article appeared in (Arts, New York, World, ...). |
| `byline` | [`ArticleSearchByline \| undefined`](../../doc/models/article-search-byline.md) | Optional | - |
| `typeOfMaterial` | `string \| undefined` | Optional | Type of asset (Correction, News, Op-Ed, Review, Video, ...). |
| `wordCount` | `number \| undefined` | Optional | Number of words in the article. |
| `uri` | `string \| undefined` | Optional | Uniquely identifies an asset. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ArticleSearchArticle1 } from 'nytimeslib';

const articleSearchArticle1: ArticleSearchArticle1 = {
  webUrl: 'web_url2',
  snippet: 'snippet8',
  printPage: 'print_page6',
  printSection: 'print_section0',
  source: 'source2',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

