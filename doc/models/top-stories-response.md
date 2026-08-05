
# Top Stories Response

*This model accepts additional fields of type unknown.*

## Structure

`TopStoriesResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| undefined` | Optional | - |
| `copyright` | `string \| undefined` | Optional | - |
| `section` | `string \| undefined` | Optional | - |
| `lastUpdated` | `string \| undefined` | Optional | - |
| `numResults` | `number \| undefined` | Optional | - |
| `results` | [`Article2[] \| undefined`](../../doc/models/article-2.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TopStoriesResponse } from 'nytimeslib';

const topStoriesResponse: TopStoriesResponse = {
  status: 'status8',
  copyright: 'copyright8',
  section: 'section6',
  lastUpdated: 'last_updated8',
  numResults: 76,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

