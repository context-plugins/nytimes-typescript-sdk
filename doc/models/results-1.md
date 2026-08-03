
# Results 1

*This model accepts additional fields of type unknown.*

## Structure

`Results1`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `publishedDate` | `string \| undefined` | Optional | When the lists were in print. |
| `previousPublishedDate` | `string \| undefined` | Optional | Date of previous overview if exists. |
| `nextPublishedDate` | `string \| undefined` | Optional | Date of next overview if exists. |
| `lists` | [`List[] \| undefined`](../../doc/models/list.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Results1 } from 'nytimeslib';

const results1: Results1 = {
  publishedDate: 'published_date2',
  previousPublishedDate: 'previous_published_date8',
  nextPublishedDate: 'next_published_date8',
  lists: [
    {
      displayName: 'display_name4',
      listNameEncoded: 'list_name_encoded6',
      updated: 'updated0',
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
        },
        {
          rank: 208,
          rankLastWeek: 38,
          weeksOnList: 242,
          asterisk: 168,
          dagger: 10,
          additionalProperties: {
            'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
          },
        },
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
    },
    {
      displayName: 'display_name4',
      listNameEncoded: 'list_name_encoded6',
      updated: 'updated0',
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
        },
        {
          rank: 208,
          rankLastWeek: 38,
          weeksOnList: 242,
          asterisk: 168,
          dagger: 10,
          additionalProperties: {
            'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
          },
        },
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
    },
    {
      displayName: 'display_name4',
      listNameEncoded: 'list_name_encoded6',
      updated: 'updated0',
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
        },
        {
          rank: 208,
          rankLastWeek: 38,
          weeksOnList: 242,
          asterisk: 168,
          dagger: 10,
          additionalProperties: {
            'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
          },
        },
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
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

