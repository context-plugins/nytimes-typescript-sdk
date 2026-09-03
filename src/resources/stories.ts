import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { Section, sectionSchema } from "../models/section.js";
import {
  svcTopstoriesV2JsonResponseSchema,
  type SvcTopstoriesV2JsonResponse,
} from "../models/svc-topstories-v2-json-response.js";
import type { Servers } from "../servers.js";

export class Stories {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getTopStoriesBySection(
    request: Stories.GetTopStoriesBySectionRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcTopstoriesV2JsonResponse, Stories.GetTopStoriesBySectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/topstories/v2/{section}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "section", value: request.section, schema: s.defaulted(sectionSchema, Section.Home) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcTopstoriesV2JsonResponseSchema },
        errorFactory: Stories.GetTopStoriesBySectionError,
      },
      options,
    );
  }
}

export namespace Stories {
  export type GetTopStoriesBySectionRequest = {
    section?: Section;
  };

  export class GetTopStoriesBySectionError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetTopStoriesBySectionError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
