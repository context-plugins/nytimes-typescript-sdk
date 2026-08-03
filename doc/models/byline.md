
# Byline

*This model accepts additional fields of type unknown.*

## Structure

`Byline`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `original` | `string \| undefined` | Optional | - |
| `person` | [`Person[] \| undefined`](../../doc/models/person.md) | Optional | - |
| `organization` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Byline } from 'nytimeslib';

const byline: Byline = {
  original: 'original2',
  person: [
    {
      firstname: 'firstname6',
      middlename: 'middlename4',
      lastname: 'lastname8',
      qualifier: 'qualifier6',
      title: 'title6',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  organization: 'organization6',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

