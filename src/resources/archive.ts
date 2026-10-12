import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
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

/**
 * Archive API - every article The New York Times published in a given month, going back to 1851.
 *
 * Source: [`archive/archive-product.yaml`](./archive/archive-product.yaml)
 */
export class Archive {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Returns an array of articles for a given month.
   *
   * @remarks
   * Pass in year and month and get back JSON with all articles for that month. The response can be
   * big (~20 megabytes) and contain thousands of articles, depending on the year and month.
   *
   * @returns An array of articles.
   *
   * @throws {@link Archive.GetArchiveByMonthError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getArchiveByMonth(
    request: Archive.GetArchiveByMonthRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcArchiveV1JsonResponse, Archive.GetArchiveByMonthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/archive/v1/{year}/{month}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "year", value: request.year, schema: s.defaulted(s.int(), 2018) },
          { name: "month", value: request.month, schema: s.defaulted(s.int(), 9) },
        ],
        query: [],
        headers: [],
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
    /** Year: 1851-2019 @default 2018 */
    year?: number;
    /** Year: 1-12 @default 9 */
    month?: number;
  };

  export class GetArchiveByMonthError extends ApiError {
    declare readonly payload: ErrorPayload<
      Declared<"svcArchiveV1Json401Error1", SvcArchiveV1Json401Error1> | Declared<"error429", undefined>
    >;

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
