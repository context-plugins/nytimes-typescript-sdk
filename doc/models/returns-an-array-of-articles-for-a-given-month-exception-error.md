
# Returns an Array of Articles for a Given Month Exception Error

*This model accepts additional fields of type unknown.*

## Structure

`ReturnsAnArrayOfArticlesForAGivenMonthExceptionError`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `fault` | [`Fault \| undefined`](../../doc/models/fault.md) | Optional | - |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
try {
  // make the API call
} catch (error) {
  if (error instanceof ReturnsAnArrayOfArticlesForAGivenMonthExceptionError) {
    console.log(error.result);
  }
}
```

