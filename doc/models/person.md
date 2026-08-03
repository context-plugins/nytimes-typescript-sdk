
# Person

*This model accepts additional fields of type unknown.*

## Structure

`Person`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `firstname` | `string \| undefined` | Optional | - |
| `middlename` | `string \| undefined` | Optional | - |
| `lastname` | `string \| undefined` | Optional | - |
| `qualifier` | `string \| undefined` | Optional | - |
| `title` | `string \| undefined` | Optional | - |
| `role` | `string \| undefined` | Optional | - |
| `organization` | `string \| undefined` | Optional | - |
| `rank` | `number \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Person } from 'nytimeslib';

const person: Person = {
  firstname: 'firstname6',
  middlename: 'middlename4',
  lastname: 'lastname8',
  qualifier: 'qualifier6',
  title: 'title6',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

