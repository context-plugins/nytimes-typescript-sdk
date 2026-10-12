import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import { Section, sectionSchema } from "../models/section.js";
import {
  svcTopstoriesV2JsonResponseSchema,
  type SvcTopstoriesV2JsonResponse,
} from "../models/svc-topstories-v2-json-response.js";
import type { Servers } from "../servers.js";

/**
 * Top Stories API - the articles currently on a section front, including the homepage.
 *
 * Source: [`top-stories/top-stories-product.yaml`](./top-stories/top-stories-product.yaml)
 */
export class Stories {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Top Stories
   *
   * @remarks
   * The Top Stories API returns an array of articles currently on the specified section.
   *
   * @returns An array of articles.
   *
   * @throws {@link Stories.GetTopStoriesBySectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTopStoriesBySection(
    request: Stories.GetTopStoriesBySectionRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcTopstoriesV2JsonResponse, Stories.GetTopStoriesBySectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/topstories/v2/{section}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "section", value: request.section, schema: s.defaulted(sectionSchema, Section.Home) },
        ],
        query: [],
        headers: [],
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
    /** The section the story appears in. @default Section.Home */
    section?: Section;
  };

  export class GetTopStoriesBySectionError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetTopStoriesBySectionError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
