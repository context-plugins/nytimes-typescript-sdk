import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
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

/**
 * Most Popular API - the most emailed, shared and viewed articles on NYTimes.com.
 *
 * Source: [`most-popular/most-popular-product.yaml`](./most-popular/most-popular-product.yaml)
 */
export class MostPopular {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Most emailed articles on NYTimes.com.
   *
   * @remarks
   * Returns an array of the most emailed articles on NYTimes.com for specified period of time (1
   * day, 7 days, or 30 days).
   *
   * @returns An array of articles.
   *
   * @throws {@link MostPopular.GetMostEmailedArticlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMostEmailedArticles(
    request: MostPopular.GetMostEmailedArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2EmailedJsonResponse, MostPopular.GetMostEmailedArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/mostpopular/v2/emailed/{period}.json"),
        auth: this.#auth.apikey,
        pathParams: [{ name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2EmailedJsonResponseSchema },
        errorFactory: MostPopular.GetMostEmailedArticlesError,
      },
      options,
    );
  }

  /**
   * Most shared articles on NYTimes.com.
   *
   * @remarks
   * Returns an array of the most shared articles on NYTimes.com for specified period of time (1
   * day, 7 days, or 30 days).
   *
   * @returns An array of articles.
   *
   * @throws {@link MostPopular.GetMostSharedArticlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMostSharedArticles(
    request: MostPopular.GetMostSharedArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/mostpopular/v2/shared/{period}.json"),
        auth: this.#auth.apikey,
        pathParams: [{ name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2SharedJsonResponseSchema },
        errorFactory: MostPopular.GetMostSharedArticlesError,
      },
      options,
    );
  }

  /**
   * Most shared articles on NYTimes.com of specified share type.
   *
   * @remarks
   * Returns an array of the most shared articles by share type on NYTimes.com for specified period
   * of time (1 day, 7 days, or 30 days).
   *
   * @returns An array of articles.
   *
   * @throws {@link MostPopular.GetMostSharedArticlesByTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMostSharedArticlesByType(
    request: MostPopular.GetMostSharedArticlesByTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2SharedJsonResponse, MostPopular.GetMostSharedArticlesByTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/mostpopular/v2/shared/{period}/{share_type}.json"),
        auth: this.#auth.apikey,
        pathParams: [
          { name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) },
          {
            name: "share_type",
            value: request.shareType,
            schema: s.defaulted(shareTypeSchema, ShareType.Facebook),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: svcMostpopularV2SharedJsonResponseSchema },
        errorFactory: MostPopular.GetMostSharedArticlesByTypeError,
      },
      options,
    );
  }

  /**
   * Most viewed articles on NYTimes.com.
   *
   * @remarks
   * Returns an array of the most viewed articles on NYTimes.com for specified period of time (1
   * day, 7 days, or 30 days).
   *
   * @returns An array of articles.
   *
   * @throws {@link MostPopular.GetMostViewedArticlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link TheNewYorkTimesApIsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMostViewedArticles(
    request: MostPopular.GetMostViewedArticlesRequest,
    options?: RequestOptions,
  ): ApiPromise<SvcMostpopularV2ViewedJsonResponse, MostPopular.GetMostViewedArticlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/svc/mostpopular/v2/viewed/{period}.json"),
        auth: this.#auth.apikey,
        pathParams: [{ name: "period", value: request.period, schema: s.defaulted(periodSchema, Period._1) }],
        query: [],
        headers: [],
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
    /** Time period: 1, 7, or 30 days. @default Period._1 */
    period?: Period;
  };

  export class GetMostEmailedArticlesError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetMostEmailedArticlesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetMostSharedArticlesRequest = {
    /** Time period: 1, 7, or 30 days. @default Period._1 */
    period?: Period;
  };

  export class GetMostSharedArticlesError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetMostSharedArticlesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetMostSharedArticlesByTypeRequest = {
    /** Time period: 1, 7, or 30 days. @default Period._1 */
    period?: Period;
    /** Share type: facebook. @default ShareType.Facebook */
    shareType?: ShareType;
  };

  export class GetMostSharedArticlesByTypeError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetMostSharedArticlesByTypeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetMostViewedArticlesRequest = {
    /** Time period: 1, 7, or 30 days. @default Period._1 */
    period?: Period;
  };

  export class GetMostViewedArticlesError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"error401", undefined> | Declared<"error429", undefined>>;

    static readonly errors: ErrorDecoders<GetMostViewedArticlesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
