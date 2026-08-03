
# Overview Response

*This model accepts additional fields of type unknown.*

## Structure

`OverviewResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `numResults` | `number \| undefined` | Optional | - |
| `results` | [`Results1 \| undefined`](../../doc/models/results-1.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { OverviewResponse } from 'nytimeslib';

const overviewResponse: OverviewResponse = {
  status: 'status4',
  copyright: 'copyright0',
  numResults: 118,
  results: {
    publishedDate: 'published_date0',
    previousPublishedDate: 'previous_published_date0',
    nextPublishedDate: 'next_published_date0',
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
      }
    ],
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

