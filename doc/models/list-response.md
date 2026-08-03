
# List Response

*This model accepts additional fields of type unknown.*

## Structure

`ListResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `numResults` | `number \| undefined` | Optional | - |
| `results` | [`Results \| undefined`](../../doc/models/results.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ListResponse } from 'nytimeslib';

const listResponse: ListResponse = {
  status: 'status0',
  copyright: 'copyright4',
  numResults: 6,
  results: {
    displayName: 'display_name6',
    listNameEncoded: 'list_name_encoded8',
    publishedDate: 'published_date0',
    updated: 'updated8',
    previousPublishedDate: 'previous_published_date0',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

