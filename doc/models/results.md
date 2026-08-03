
# Results

*This model accepts additional fields of type unknown.*

## Structure

`Results`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `displayName` | `string \| undefined` | Optional | Display name for the list. |
| `listNameEncoded` | `string \| undefined` | Optional | List name encoded for the URL path. |
| `publishedDate` | `string \| undefined` | Optional | When the list was in print. |
| `updated` | `string \| undefined` | Optional | How often the list is updated (WEEKLY or MONTHLY). |
| `previousPublishedDate` | `string \| undefined` | Optional | Date of previous list if exists. |
| `nextPublishedDate` | `string \| undefined` | Optional | Date of next list if exists. |
| `books` | [`Book[] \| undefined`](../../doc/models/book.md) | Optional | - |
| `corrections` | [`Correction[] \| undefined`](../../doc/models/correction.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Results } from 'nytimeslib';

const results: Results = {
  displayName: 'display_name6',
  listNameEncoded: 'list_name_encoded8',
  publishedDate: 'published_date0',
  updated: 'updated8',
  previousPublishedDate: 'previous_published_date0',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

