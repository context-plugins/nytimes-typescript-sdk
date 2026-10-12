import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { bylineSchema, type Byline } from "./byline.js";
import { headlineSchema, type Headline } from "./headline.js";
import { keywordSchema, type Keyword } from "./keyword.js";
import { multimediaSchema, type Multimedia } from "./multimedia.js";

export type Article = {
  /** Article URL. */
  webUrl?: string;
  snippet?: string;
  /** Page in print (e.g. "1"). Empty string when not applicable. */
  printPage?: string;
  /** Section in print (e.g. A). */
  printSection?: string;
  source?: string;
  multimedia?: Multimedia[];
  headline?: Headline;
  keywords?: Keyword[];
  /** Publication date. */
  pubDate?: string;
  /** Document type (article, multimedia). */
  documentType?: string;
  /** Desk in the newsroom that worked on the story (Foreign, Metro, Sports, ...). */
  newsDesk?: string;
  /** Section that the article appeared in (New York, Sports, World, ...). */
  sectionName?: string;
  byline?: Byline;
  /** Type of asset (Correction, News, Op-Ed, Review, Video, ...). */
  typeOfMaterial?: string;
  id?: string;
  /** Number of words in the article. */
  wordCount?: number;
  /** Uniquely identifies an asset. */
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
  wordCount: s.optional(s.int()),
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
