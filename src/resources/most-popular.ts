import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { Period, periodSchema } from "../models/period.js";
import { ShareType, shareTypeSchema } from "../models/share-type.js";
import {
  svcMostpopularV2EmailedJsonResponseSchema,
  type SvcMostpopularV2EmailedJsonResponse,
} from "../models/svc-mostpopular-v2-emailed-json-response.js";
import {
  svcMostpopularV2SharedJsonResponseSchema,
  type SvcMostpopularV2SharedJsonResponse,
} from "../models/svc-mostpopular-v2-shared-json-response.js";
import {
  svcMostpopularV2ViewedJsonResponseSchema,
  type SvcMostpopularV2ViewedJsonResponse,
} from "../models/svc-mostpopular-v2-viewed-json-response.js";
import type { Servers } from "../servers.js";

export class MostPopular {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getMostEmailedArticles(
    request: MostPopular.GetMostEmailedArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2EmailedJsonResponse, MostPopular.GetMostEmailedArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/mostpopular/v2/emailed/{period}.json"),
        auth: this.#auth.apikey,
        pathParams: [{ name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2EmailedJsonResponseSchema },
        errorFactory: MostPopular.GetMostEmailedArticlesError,
      },
      options,
    );
  }

  getMostSharedArticles(
    request: MostPopular.GetMostSharedArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/mostpopular/v2/shared/{period}.json"),
        auth: this.#auth.apikey,
        pathParams: [{ name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2SharedJsonResponseSchema },
        errorFactory: MostPopular.GetMostSharedArticlesError,
      },
      options,
    );
  }

  getMostSharedArticlesByType(
    request: MostPopular.GetMostSharedArticlesByTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesByTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/mostpopular/v2/shared/{period}/{share_type}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) },
          {
            name: "share_type",
            value: request.shareType,
            schema: s.defaulted(shareTypeSchema, ShareType.Facebook),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2SharedJsonResponseSchema },
        errorFactory: MostPopular.GetMostSharedArticlesByTypeError,
      },
      options,
    );
  }

  getMostViewedArticles(
    request: MostPopular.GetMostViewedArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2ViewedJsonResponse, MostPopular.GetMostViewedArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/svc/mostpopular/v2/viewed/{period}.json"),
        auth: this.#auth.apikey,
        pathParams: [{ name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2ViewedJsonResponseSchema },
        errorFactory: MostPopular.GetMostViewedArticlesError,
      },
      options,
    );
  }
}

export namespace MostPopular {
  export type GetMostEmailedArticlesRequest = {
    period?: Period;
  };

  export class GetMostEmailedArticlesError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetMostEmailedArticlesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetMostSharedArticlesRequest = {
    period?: Period;
  };

  export class GetMostSharedArticlesError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetMostSharedArticlesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetMostSharedArticlesByTypeRequest = {
    period?: Period;
    shareType?: ShareType;
  };

  export class GetMostSharedArticlesByTypeError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetMostSharedArticlesByTypeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetMostViewedArticlesRequest = {
    period?: Period;
  };

  export class GetMostViewedArticlesError extends ResponseError<
    Declared<"error401", undefined> | Declared<"error429", undefined>
  > {
    static readonly errors: ErrorDecoders<GetMostViewedArticlesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
