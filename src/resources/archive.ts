import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import {
  svcArchiveV1JsonResponseSchema,
  type SvcArchiveV1JsonResponse,
} from "../models/svc-archive-v1-json-response.js";
import {
  svcArchiveV1Json401Error1Schema,
  type SvcArchiveV1Json401Error1,
} from "../models/svc-archive-v1-json401-error1.js";
import type { Servers } from "../servers.js";

export class Archive {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getArchiveByMonth(
    request: Archive.GetArchiveByMonthRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcArchiveV1JsonResponse, Archive.GetArchiveByMonthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/archive/v1/{year}/{month}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "year", value: request.year, schema: s.defaulted(s.number(), 2018) },
          { name: "month", value: request.month, schema: s.defaulted(s.number(), 9) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcArchiveV1JsonResponseSchema },
        errorFactory: Archive.GetArchiveByMonthError,
      },
      options,
    );
  }
}

export namespace Archive {
  export type GetArchiveByMonthRequest = {
    year?: number;
    month?: number;
  };

  export class GetArchiveByMonthError extends ResponseError<
    Declared<"svcArchiveV1Json401Error1", SvcArchiveV1Json401Error1> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetArchiveByMonthError> = [
      {
        on: 401,
        kind: "svcArchiveV1Json401Error1",
        decode: { kind: "json", schema: svcArchiveV1Json401Error1Schema },
      },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
