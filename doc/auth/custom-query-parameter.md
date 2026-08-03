
# Custom Query Parameter



Documentation for accessing and setting credentials for apikey.

## Auth Credentials

| Name | Type | Description | Setter |
|  --- | --- | --- | --- |
| api-key | `string` | - | `apiKey` |



**Note:** Auth credentials can be set using `customQueryAuthenticationCredentials` object in the client.

## Usage Example

### Client Initialization

You must provide credentials in the client as shown in the following code snippet.

```ts
import { Client } from 'nytimeslib';

const client = new Client({
  customQueryAuthenticationCredentials: {
    'api-key': 'api-key'
  },
});
```


