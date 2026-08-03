
# Viewed Article

*This model accepts additional fields of type unknown.*

## Structure

`ViewedArticle`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `url` | `string \| undefined` | Optional | Article's URL. |
| `adxKeywords` | `string \| undefined` | Optional | Semicolon separated list of keywords. |
| `column` | `string \| undefined` | Optional | Deprecated. Set to null. |
| `section` | `string \| undefined` | Optional | Article's section (e.g. Sports). |
| `byline` | `string \| undefined` | Optional | Article's byline (e.g. By Thomas L. Friedman). |
| `type` | `string \| undefined` | Optional | Asset type (e.g. Article, Interactive, ...). |
| `title` | `string \| undefined` | Optional | Article's headline (e.g. When the Cellos Play, the Cows Come Home). |
| `abstract` | `string \| undefined` | Optional | Brief summary of the article. |
| `publishedDate` | `string \| undefined` | Optional | When the article was published on the web (e.g. 2021-04-19). |
| `source` | `string \| undefined` | Optional | Publisher (e.g. New York Times). |
| `id` | `number \| undefined` | Optional | Asset ID number (e.g. 100000007772696). |
| `assetId` | `number \| undefined` | Optional | Asset ID number (e.g. 100000007772696). |
| `desFacet` | `string[] \| undefined` | Optional | Array of description facets (e.g. Quarantine (Life and Culture)). |
| `orgFacet` | `string[] \| undefined` | Optional | Array of organization facets (e.g. Sullivan Street Bakery). |
| `perFacet` | `string[] \| undefined` | Optional | Array of person facets (e.g. Bittman, Mark). |
| `geoFacet` | `string[] \| undefined` | Optional | Array of geographic facets (e.g. Canada). |
| `media` | [`Media[] \| undefined`](../../doc/models/media.md) | Optional | Array of images. |
| `uri` | `string \| undefined` | Optional | An article's globally unique identifier. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ViewedArticle } from 'nytimeslib';

const viewedArticle: ViewedArticle = {
  url: 'url8',
  adxKeywords: 'adx_keywords0',
  column: 'column0',
  section: 'section8',
  byline: 'byline6',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

