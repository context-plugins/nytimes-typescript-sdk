
# Book

*This model accepts additional fields of type unknown.*

## Structure

`Book`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `rank` | `number \| undefined` | Optional | Rank on the list. |
| `rankLastWeek` | `number \| undefined` | Optional | Rank on list last week. |
| `weeksOnList` | `number \| undefined` | Optional | Number of weeks on list. |
| `asterisk` | `number \| undefined` | Optional | Book's sales are barely distinguishable from those of the book above it. |
| `dagger` | `number \| undefined` | Optional | Some retailers report receiving bulk orders. |
| `primaryIsbn13` | `string \| undefined` | Optional | The book's ID, which is usually an ISBN 13. |
| `publisher` | `string \| undefined` | Optional | Publisher name. |
| `description` | `string \| undefined` | Optional | A short description of the book. |
| `title` | `string \| undefined` | Optional | The book title. |
| `author` | `string \| undefined` | Optional | The book author. |
| `contributor` | `string \| undefined` | Optional | The book author. |
| `bookImage` | `string \| undefined` | Optional | Book cover image. |
| `amazonProductUrl` | `string \| undefined` | Optional | A link to the book on Amazon. |
| `ageGroup` | `string \| undefined` | Optional | Book age group. |
| `bookReviewLink` | `string \| undefined` | Optional | Link to NYT book review. |
| `sundayReviewLink` | `string \| undefined` | Optional | Link to NYT Sunday book review. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Book } from 'nytimeslib';

const book: Book = {
  rank: 50,
  rankLastWeek: 36,
  weeksOnList: 240,
  asterisk: 166,
  dagger: 248,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

