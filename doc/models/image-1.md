
# Image 1

*This model accepts additional fields of type unknown.*

## Structure

`Image1`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `link` | `string \| undefined` | Optional | - |
| `title` | `string \| undefined` | Optional | - |
| `url` | `string \| undefined` | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Image1 } from 'nytimeslib';

const image1: Image1 = {
  link: 'link8',
  title: 'title6',
  url: 'url2',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

