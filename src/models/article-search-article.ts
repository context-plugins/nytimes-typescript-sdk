import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { articleSearchBylineSchema, type ArticleSearchByline } from "./article-search-byline.js";
import { articleSearchHeadlineSchema, type ArticleSearchHeadline } from "./article-search-headline.js";
import { articleSearchKeywordSchema, type ArticleSearchKeyword } from "./article-search-keyword.js";
import { articleSearchMultimediaSchema, type ArticleSearchMultimedia } from "./article-search-multimedia.js";

export type ArticleSearchArticle = {
  webUrl?: string;
  snippet?: string;
  printPage?: string;
  printSection?: string;
  source?: string;
  multimedia?: ArticleSearchMultimedia;
  headline?: ArticleSearchHeadline;
  keywords?: ArticleSearchKeyword[];
  pubDate?: string;
  documentType?: string;
  desk?: string;
  sectionName?: string;
  byline?: ArticleSearchByline;
  typeOfMaterial?: string;
  wordCount?: number;
  uri?: string;
};

export const articleSearchArticleSchema: Schema<ArticleSearchArticle> = s.object<ArticleSearchArticle>({
  webUrl: s.optional(s.string()),
  snippet: s.optional(s.string()),
  printPage: s.optional(s.string()),
  printSection: s.optional(s.string()),
  source: s.optional(s.string()),
  multimedia: s.optional(s.lazy(() => articleSearchMultimediaSchema)),
  headline: s.optional(s.lazy(() => articleSearchHeadlineSchema)),
  keywords: s.optional(s.array(s.lazy(() => articleSearchKeywordSchema))),
  pubDate: s.optional(s.string()),
  documentType: s.optional(s.string()),
  desk: s.optional(s.string()),
  sectionName: s.optional(s.string()),
  byline: s.optional(s.lazy(() => articleSearchBylineSchema)),
  typeOfMaterial: s.optional(s.string()),
  wordCount: s.optional(s.number()),
  uri: s.optional(s.string()),
  _keysMap: {
    webUrl: "web_url",
    printPage: "print_page",
    printSection: "print_section",
    pubDate: "pub_date",
    documentType: "document_type",
    sectionName: "section_name",
    typeOfMaterial: "type_of_material",
    wordCount: "word_count",
  },
});
