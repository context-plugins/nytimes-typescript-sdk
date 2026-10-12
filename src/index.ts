export { TheNewYorkTimesApIsClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { TokenProvider } from "./core/auth/credentials.js";

export { Search } from "./resources/search.js";
export { Archive } from "./resources/archive.js";
export { Stories } from "./resources/stories.js";
export { MostPopular } from "./resources/most-popular.js";
export { Books } from "./resources/books.js";
export { Rss } from "./resources/rss.js";

export { articleSchema, type Article } from "./models/article.js";
export { article1Schema, type Article1 } from "./models/article1.js";
export { articleSearchArticleSchema, type ArticleSearchArticle } from "./models/article-search-article.js";
export { articleSearchBylineSchema, type ArticleSearchByline } from "./models/article-search-byline.js";
export { articleSearchHeadlineSchema, type ArticleSearchHeadline } from "./models/article-search-headline.js";
export { articleSearchKeywordSchema, type ArticleSearchKeyword } from "./models/article-search-keyword.js";
export {
  articleSearchMultimediaSchema,
  type ArticleSearchMultimedia,
} from "./models/article-search-multimedia.js";
export { bookSchema, type Book } from "./models/book.js";
export { bylineSchema, type Byline } from "./models/byline.js";
export { channelSchema, type Channel } from "./models/channel.js";
export { correctionSchema, type Correction } from "./models/correction.js";
export { detailSchema, type Detail } from "./models/detail.js";
export { emailedArticleSchema, type EmailedArticle } from "./models/emailed-article.js";
export { faultSchema, type Fault } from "./models/fault.js";
export { headlineSchema, type Headline } from "./models/headline.js";
export { imageSchema, type Image } from "./models/image.js";
export { image1Schema, type Image1 } from "./models/image1.js";
export { itemSchema, type Item } from "./models/item.js";
export { keywordSchema, type Keyword } from "./models/keyword.js";
export { legacySchema, type Legacy } from "./models/legacy.js";
export { listSchema, type List } from "./models/list.js";
export { listResponseSchema, type ListResponse } from "./models/list-response.js";
export { mediaSchema, type Media } from "./models/media.js";
export { mediaMetadataSchema, type MediaMetadata } from "./models/media-metadata.js";
export { metaSchema, type Meta } from "./models/meta.js";
export { meta1Schema, type Meta1 } from "./models/meta1.js";
export { multimediaSchema, type Multimedia } from "./models/multimedia.js";
export { multimedia1Schema, type Multimedia1 } from "./models/multimedia1.js";
export { overviewResponseSchema, type OverviewResponse } from "./models/overview-response.js";
export { personSchema, type Person } from "./models/person.js";
export { responseSchema, type Response } from "./models/response.js";
export { response1Schema, type Response1 } from "./models/response1.js";
export { resultsSchema, type Results } from "./models/results.js";
export { results1Schema, type Results1 } from "./models/results1.js";
export {
  servicesXmlRssNytXmlResponseSchema,
  type ServicesXmlRssNytXmlResponse,
} from "./models/services-xml-rss-nyt-xml-response.js";
export { sharedArticleSchema, type SharedArticle } from "./models/shared-article.js";
export {
  svcArchiveV1Json401ErrorSchema,
  type SvcArchiveV1Json401Error,
} from "./models/svc-archive-v1-json401-error.js";
export {
  svcArchiveV1Json401Error1Schema,
  type SvcArchiveV1Json401Error1,
} from "./models/svc-archive-v1-json401-error1.js";
export {
  svcArchiveV1JsonResponseSchema,
  type SvcArchiveV1JsonResponse,
} from "./models/svc-archive-v1-json-response.js";
export {
  svcMostpopularV2EmailedJsonResponseSchema,
  type SvcMostpopularV2EmailedJsonResponse,
} from "./models/svc-mostpopular-v2-emailed-json-response.js";
export {
  svcMostpopularV2SharedJsonResponseSchema,
  type SvcMostpopularV2SharedJsonResponse,
} from "./models/svc-mostpopular-v2-shared-json-response.js";
export {
  svcMostpopularV2ViewedJsonResponseSchema,
  type SvcMostpopularV2ViewedJsonResponse,
} from "./models/svc-mostpopular-v2-viewed-json-response.js";
export {
  svcSearchV2ArticlesearchJsonResponseSchema,
  type SvcSearchV2ArticlesearchJsonResponse,
} from "./models/svc-search-v2-articlesearch-json-response.js";
export {
  svcTopstoriesV2JsonResponseSchema,
  type SvcTopstoriesV2JsonResponse,
} from "./models/svc-topstories-v2-json-response.js";
export { viewedArticleSchema, type ViewedArticle } from "./models/viewed-article.js";
export { Period, periodSchema } from "./models/period.js";
export { Section, sectionSchema } from "./models/section.js";
export { Section1, section1Schema } from "./models/section1.js";
export { ShareType, shareTypeSchema } from "./models/share-type.js";
export { Sort, sortSchema } from "./models/sort.js";

export {
  CoreError as TheNewYorkTimesApIsError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { ErrorPayload, Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded } from "./core/validation/schema.js";
