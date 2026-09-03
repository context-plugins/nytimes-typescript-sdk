import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { bylineSchema, type Byline } from "./byline.js";
import { headlineSchema, type Headline } from "./headline.js";
import { keywordSchema, type Keyword } from "./keyword.js";
import { multimediaSchema, type Multimedia } from "./multimedia.js";

export type Article = {
  webUrl?: string;
  snippet?: string;
  printPage?: string;
  printSection?: string;
  source?: string;
  multimedia?: Multimedia[];
  headline?: Headline;
  keywords?: Keyword[];
  pubDate?: string;
  documentType?: string;
  newsDesk?: string;
  sectionName?: string;
  byline?: Byline;
  typeOfMaterial?: string;
  id?: string;
  wordCount?: number;
  uri?: string;
};

export const articleSchema: Schema<Article> = s.object<Article>({
  webUrl: s.optional(s.string()),
  snippet: s.optional(s.string()),
  printPage: s.optional(s.string()),
  printSection: s.optional(s.string()),
  source: s.optional(s.string()),
  multimedia: s.optional(s.array(s.lazy(() => multimediaSchema))),
  headline: s.optional(s.lazy(() => headlineSchema)),
  keywords: s.optional(s.array(s.lazy(() => keywordSchema))),
  pubDate: s.optional(s.string()),
  documentType: s.optional(s.string()),
  newsDesk: s.optional(s.string()),
  sectionName: s.optional(s.string()),
  byline: s.optional(s.lazy(() => bylineSchema)),
  typeOfMaterial: s.optional(s.string()),
  id: s.optional(s.string()),
  wordCount: s.optional(s.number()),
  uri: s.optional(s.string()),
  _keysMap: {
    webUrl: "web_url",
    printPage: "print_page",
    printSection: "print_section",
    pubDate: "pub_date",
    documentType: "document_type",
    newsDesk: "news_desk",
    sectionName: "section_name",
    typeOfMaterial: "type_of_material",
    id: "_id",
    wordCount: "word_count",
  },
});
