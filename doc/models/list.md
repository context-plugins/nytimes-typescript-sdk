
# List

*This model accepts additional fields of type unknown.*

## Structure

`List`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `displayName` | `string \| undefined` | Optional | Display name for the list. |
| `listNameEncoded` | `string \| undefined` | Optional | List name encoded for the URL path. |
| `updated` | `string \| undefined` | Optional | How often the list is updated (WEEKLY or MONTHLY). |
| `books` | [`Book[] \| undefined`](../../doc/models/book.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { List } from 'nytimeslib';

const list: List = {
  displayName: 'display_name2',
  listNameEncoded: 'list_name_encoded4',
  updated: 'updated2',
  books: [
    {
      rank: 208,
      rankLastWeek: 38,
      weeksOnList: 242,
      asterisk: 168,
      dagger: 10,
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

