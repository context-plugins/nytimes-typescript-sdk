
# Getting Started with nytimes

## Introduction

The Archive API returns an array of NYT articles for a given month, going back to 1851.  Its response fields are the same as the Article Search API. The Archive API is very useful if you want to build your own database of NYT article metadata. You simply pass the API the year and month and it returns a JSON object with all articles for that month.  The API response size can be large (~20mb) and isn't meant to be called from the browser.

```sh
/{year}/{month}.json
```

### Example Call

```sh
https://api.nytimes.com/svc/archive/v1/2024/1.json?api-key=yourkey
```

### Working with the Data

The [jq](https://jqlang.github.io/jq/) command is very helpful with viewing, filtering, and transforming the JSON data.

```sh
curl -s -o nyt-2024-1.json https://api.nytimes.com/svc/archive/v1/2024/1.json?api-key=yourkey
jq . nyt-2024-1.json | more
```

For example you can use `jq` along with `sort` and `uniq` to get article section counts.

```sh
jq -r '.response.docs[].section_name' nyt-2024-1.json | sort | uniq -c | sort -rn
767 U.S.
497 World
...
```

Or use `jq` to get URLs for articles in the "Politics" subsection.

```sh
jq -r '.response.docs[] | select(.subsection_name == "Politics") | .web_url' nyt-2024-1.json
```

Or print the headline and byline for articles with the "Restaurants" keyword.

```sh
jq -r '.response.docs[] | select(.keywords[].value == "Restaurants") | "\(.headline.main) \(.byline.original)"' nyt-2024-1.json
```

Or get article URLs with print section and print page.

```sh
jq -r '.response.docs[] | select(.print_section != null) | "\(.print_section) \(.print_page) \(.web_url)"' nyt-2024-1.json
```

Or use [imgcat](https://pypi.org/project/imgcat/) to show images from "Food" articles in [iTerm2](https://iterm2.com/).

```sh
jq -r '.response.docs[] | select(.section_name == "Food") | .multimedia[] | select(.crop_name == "articleLarge") | .url' nyt-2024-1.json | head -n 10 | xargs -n1 -I\{\} /bin/bash -c 'URL="https://static01.nyt.com/{}"; echo "$URL"; sleep 5; curl -s "$URL" | imgcat'
```

,
Use the Article Search API to look up articles by keyword.  You can refine your search using filters.

```
/articlesearch.json?q={query}&fq={filter}
```

### Example Call

```
https://api.nytimes.com/svc/search/v2/articlesearch.json?q=election&api-key=yourkey
```

### Recent API Changes

**Note:** On April 8, 2025 the Article Search API changed.

- The filter field names are different (e.g. source is now source.vernacular), see the Filter Query Fields table below for the full list of the new field names.
- The `facet`, `facet_fields`, `facet_filter`, and `fl` query parameters are no longer supported.
- The `multimedia` array in the response is simplified to only contain two crops: default and thumbnail.

### Filtering Your Search

Use filters to narrow the scope of your search. You can specify the fields and the values that your query will be filtered on. The Article Search API uses [Elasticsearch](https://www.elastic.co/guide/en/elasticsearch/reference/current/query-dsl-simple-query-string-query.html#simple-query-string-syntax). The filter query (fq) uses standard [Lucene syntax](http://www.lucenetutorial.com/lucene-query-syntax.html). Separate the filter field name and value with a colon, and surround multiple values with parentheses.

```
field-name:("value1", "value2", ... "value n")
```

The default connector for values in parentheses is OR. If you declare an explicit boolean value, it must be capitalized (e.g. AND).  You can filter on multiple values and fields.

```
field-name-1:("value1") AND field-name-2:("value2", "value3")
```

For a list of all fields you can filter on, see the Filter Query Fields table below.

You can also query by search text.

#### Pagination

The Article Search API returns a max of 10 results at a time. The meta node in the response contains the total number of matches ("hits") and the current offset. Use the page query parameter to paginate thru results (page=0 for results 1-10, page=1 for 11-20, ...). You can paginate thru up to 100 pages (1,000 results). If you get too many results try filtering by date range. Hits shows 10,000 if there are 10,000 or more results.

#### Filter Query Examples

Here are some example filter queries.

Restrict your search to articles with International New York Times as the source:

```
fq=source.vernacular:"International New York Times"
```

Restrict your search to articles from either the Culture or Foreign desks:

```
fq=desk:("Culture", "Foreign")
```

Restrict your search to articles that are about New York City and from the Culture desk:

```
fq=desk:"Culture" AND timesTag.location:"New York City"
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?fq=desk%3A%22Culture%22%20AND%20timesTag.location%3A%22New%20York%20City%22&api-key={api-key}>

#### Query Examples

If you do not specify a field, the scope of the query will look for matches in the body, headline and byline. The example below will restrict your search to articles with 'climate' and 'change' in the body, headline or byline:

```
q=climate change
```

Put in quotes to do an exact match:

```
q="climate change"
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?q=%22climate%20change%22&api-key={api-key}>

#### Combo Examples

You can search using both the query parameter (q) and the filter query parameter (fq) at the same time.

Find articles with the word Pokemon that were on the print paper's front page:

```
q=Pokemon fq=Article.printInformation.page:1 AND Article.printInformation.section:("A", "1")
```

Find news articles with the word sofa and tagged with the Germany location Tag.

```
q=sofa fq=typeOfMaterials:News AND timesTag.location:Germany
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?q=sofa&begin_date=19960122&end_date=20060122&fq=typeOfMaterials%3ANews%20AND%20timesTag.location%3AGermany&api-key={api-key}>

#### Times Tags Examples

The New York Times maintains a taxonomy of semantic tags, known as Times Tags.
You can filter by Times Tags.

Get articles tagged with the "Olympic Games (2026)" subject tag:

```
fq=timesTag.subject:"Olympic Games (2026)"
```

Get articles that have the "United Nations" and the "Security Council (UN)" organization tags:

```
fq=timesTag.organization:("United Nations" AND "Security Council (UN)")
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?&fq=timesTag.organization%3A(%22United%20Nations%22%20AND%20%22Security%20Council%20(UN)%22)&api-key={api-key}>

#### Reviews Examples

Get book reviews.

```
fq=typeOfMaterials:Review AND section.name:Books
```

Get movie reviews.

```
fq=typeOfMaterials:Review AND section.name:Movies
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?&fq=typeOfMaterials%3AReview%20AND%20section.name%3ABooks&begin_date=20250101&end_date=20260101&api-key={api-key}>

#### Filter Query Fields

Field                              | Type
---------------------------------- | -------
addendums.body                     | Text
addendums.type                     | Keyword
bylines.prefix                     | Keyword
bylines.renderedRepresentation     | Text
collections.collectionType         | Keyword
collections.name                   | Keyword
collections.uri                    | Keyword
collections.slug                   | Keyword
column.collectionType              | Keyword
column.name                        | Keyword
column.uri                         | Keyword
contributingDesks                  | Keyword
credits.creator.displayName        | Text
credits.creator.role               | Keyword
credits.creator.uri                | Keyword
desk                               | Keyword
desk.contains                      | Text
firstPublished                     | Date
headline.default                   | Text
headline.seo                       | Text
kicker                             | Keyword
kicker.contains                    | Text
language.code                      | Keyword
language.name                      | Keyword
lastMajorModification              | Date
lastModified                       | Date
originalDesk.type                  | Keyword
previouslyPublishedUrls            | Keyword
section.displayName                | Keyword
section.displayName.contains       | Text
section.name                       | Keyword
section.uri                        | Keyword
slug                               | Keyword
source.displayName                 | Text
source.vernacular                  | Text
source.uri                         | Keyword
sourceApplication                  | Keyword
sourceId                           | Keyword
sourcePublisher                    | Keyword
subsection.displayName             | Keyword
subsection.displayName.contains    | Text
subsection.name                    | Keyword
subsection.uri                     | Keyword
summary                            | Text
timesTags.displayName              | Keyword
timesTags.type                     | Keyword
timesTags.uri                      | Keyword
timesTags.vernacular               | Keyword
timesTag.location                  | Keyword
timesTag.location.contains         | Text
timesTag.organization              | Keyword
timesTag.organization.contains     | Text
timesTag.person                    | Keyword
timesTag.person.contains           | Text
timesTag.subject                   | Keyword
timesTag.subject.contains          | Text
timesTag.title                     | Keyword
timesTag.title.contains            | Text
tone                               | Keyword
typeOfMaterials                    | Keyword
type                               | Keyword
uri                                | Keyword
url                                | Keyword

##### Article Specific Filters

Field                                     | Type
----------------------------------------- | -------
Article.body                              | Text
Article.dateline.renderedDateline         | Text
Article.printInformation.edition          | Keyword
Article.printInformation.headline         | Text
Article.printInformation.illustrationText | Keyword
Article.printInformation.page             | Keyword
Article.printInformation.reconciled       | Boolean
Article.printInformation.section          | Keyword
Article.wordCount                         | Integer

##### Interactive Specific Filters

Field                                         | Type
--------------------------------------------- | -------
Interactive.printInformation.edition          | Keyword
Interactive.printInformation.headline         | Text
Interactive.printInformation.illustrationText | Keyword
Interactive.printInformation.page             | Keyword
Interactive.printInformation.reconciled       | Boolean
Interactive.printInformation.section          | Keyword
Interactive.textFormat.unformattedText        | Text

##### Desk Values (partial list)

* Arts&Leisure
* BookReview
* Business
* Climate
* Corrections
* Culture
* Dining
* Español
* Express
* Foreign
* Games
* Graphics
* Learning
* Letters
* Magazine
* Metro
* NYTNow
* National
* Obits
* OpEd
* Podcasts
* Politics
* RealEstate
* Science
* Styles
* Summary
* SundayBusiness
* TStyle
* Travel
* Washington
* Weather
* Weekend
* Well

##### Section Names (partial list)

* Arts
* Books
* Briefing
* Climate
* Corrections
* En español
* Fashion
* Food
* Gameplay
* Guide
* Headway
* Health
* Home Page
* Job Market
* Lens
* Magazine
* Movies
* Multimedia/Photos
* New York
* Obituaries
* Opinion
* Parenting
* Podcasts
* Reader Center
* Real Estate
* Science
* Smarter Living
* Sports
* Style
* Sunday Review
* T Brand
* T Magazine
* The Learning Network
* The New York Times Presents
* The Upshot
* The Weekly
* Theater
* Times Insider
* Today's Paper
* Travel
* U.S.
* Universal
* Well
* World
* Your Money

##### Type of Material Values

* Addendum
* An Analysis
* An Appraisal
* Archives
* Article
* Banner
* Biography
* Birth Notice
* Blog
* Brief
* Caption
* Chronology
* Column
* Correction
* Economic Analysis
* Editorial
* Editorial Cartoon
* Editors' Note
* First Chapter
* Front Page
* Glossary
* Interactive Feature
* Interactive Graphic
* Interview
* Letter
* List
* Marriage Announcement
* Military Analysis
* News
* News Analysis
* Newsletter
* Obituary
* Obituary (Obit)
* Op-Ed
* Paid Death Notice
* Postscript
* Premium
* Question
* Quote
* Recipe
* Review
* Schedule
* SectionFront
* Series
* Slideshow
* Special Report
* Statistics
* Summary
* Text
* Video
* Web Log,
  Use the Article Search API to look up articles by keyword.  You can refine your search using filters.

```
/articlesearch.json?q={query}&fq={filter}
```

### Example Call

```
https://api.nytimes.com/svc/search/v2/articlesearch.json?q=election&api-key=yourkey
```

### Recent API Changes

**Note:** On April 8, 2025 the Article Search API changed.

- The filter field names are different (e.g. source is now source.vernacular), see the Filter Query Fields table below for the full list of the new field names.
- The `facet`, `facet_fields`, `facet_filter`, and `fl` query parameters are no longer supported.
- The `multimedia` array in the response is simplified to only contain two crops: default and thumbnail.

### Filtering Your Search

Use filters to narrow the scope of your search. You can specify the fields and the values that your query will be filtered on. The Article Search API uses [Elasticsearch](https://www.elastic.co/guide/en/elasticsearch/reference/current/query-dsl-simple-query-string-query.html#simple-query-string-syntax). The filter query (fq) uses standard [Lucene syntax](http://www.lucenetutorial.com/lucene-query-syntax.html). Separate the filter field name and value with a colon, and surround multiple values with parentheses.

```
field-name:("value1", "value2", ... "value n")
```

The default connector for values in parentheses is OR. If you declare an explicit boolean value, it must be capitalized (e.g. AND).  You can filter on multiple values and fields.

```
field-name-1:("value1") AND field-name-2:("value2", "value3")
```

For a list of all fields you can filter on, see the Filter Query Fields table below.

You can also query by search text.

#### Pagination

The Article Search API returns a max of 10 results at a time. The meta node in the response contains the total number of matches ("hits") and the current offset. Use the page query parameter to paginate thru results (page=0 for results 1-10, page=1 for 11-20, ...). You can paginate thru up to 100 pages (1,000 results). If you get too many results try filtering by date range. Hits shows 10,000 if there are 10,000 or more results.

#### Filter Query Examples

Here are some example filter queries.

Restrict your search to articles with International New York Times as the source:

```
fq=source.vernacular:"International New York Times"
```

Restrict your search to articles from either the Culture or Foreign desks:

```
fq=desk:("Culture", "Foreign")
```

Restrict your search to articles that are about New York City and from the Culture desk:

```
fq=desk:"Culture" AND timesTag.location:"New York City"
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?fq=desk%3A%22Culture%22%20AND%20timesTag.location%3A%22New%20York%20City%22&api-key={api-key}>

#### Query Examples

If you do not specify a field, the scope of the query will look for matches in the body, headline and byline. The example below will restrict your search to articles with 'climate' and 'change' in the body, headline or byline:

```
q=climate change
```

Put in quotes to do an exact match:

```
q="climate change"
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?q=%22climate%20change%22&api-key={api-key}>

#### Combo Examples

You can search using both the query parameter (q) and the filter query parameter (fq) at the same time.

Find articles with the word Pokemon that were on the print paper's front page:

```
q=Pokemon fq=Article.printInformation.page:1 AND Article.printInformation.section:("A", "1")
```

Find news articles with the word sofa and tagged with the Germany location Tag.

```
q=sofa fq=typeOfMaterials:News AND timesTag.location:Germany
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?q=sofa&begin_date=19960122&end_date=20060122&fq=typeOfMaterials%3ANews%20AND%20timesTag.location%3AGermany&api-key={api-key}>

#### Times Tags Examples

The New York Times maintains a taxonomy of semantic tags, known as Times Tags.
You can filter by Times Tags.

Get articles tagged with the "Olympic Games (2026)" subject tag:

```
fq=timesTag.subject:"Olympic Games (2026)"
```

Get articles that have the "United Nations" and the "Security Council (UN)" organization tags:

```
fq=timesTag.organization:("United Nations" AND "Security Council (UN)")
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?&fq=timesTag.organization%3A(%22United%20Nations%22%20AND%20%22Security%20Council%20(UN)%22)&api-key={api-key}>

#### Reviews Examples

Get book reviews.

```
fq=typeOfMaterials:Review AND section.name:Books
```

Get movie reviews.

```
fq=typeOfMaterials:Review AND section.name:Movies
```

##### Example URL

<https://api.nytimes.com/svc/search/v2/articlesearch.json?&fq=typeOfMaterials%3AReview%20AND%20section.name%3ABooks&begin_date=20250101&end_date=20260101&api-key={api-key}>

#### Filter Query Fields

Field                              | Type
---------------------------------- | -------
addendums.body                     | Text
addendums.type                     | Keyword
bylines.prefix                     | Keyword
bylines.renderedRepresentation     | Text
collections.collectionType         | Keyword
collections.name                   | Keyword
collections.uri                    | Keyword
collections.slug                   | Keyword
column.collectionType              | Keyword
column.name                        | Keyword
column.uri                         | Keyword
contributingDesks                  | Keyword
credits.creator.displayName        | Text
credits.creator.role               | Keyword
credits.creator.uri                | Keyword
desk                               | Keyword
desk.contains                      | Text
firstPublished                     | Date
headline.default                   | Text
headline.seo                       | Text
kicker                             | Keyword
kicker.contains                    | Text
language.code                      | Keyword
language.name                      | Keyword
lastMajorModification              | Date
lastModified                       | Date
originalDesk.type                  | Keyword
previouslyPublishedUrls            | Keyword
section.displayName                | Keyword
section.displayName.contains       | Text
section.name                       | Keyword
section.uri                        | Keyword
slug                               | Keyword
source.displayName                 | Text
source.vernacular                  | Text
source.uri                         | Keyword
sourceApplication                  | Keyword
sourceId                           | Keyword
sourcePublisher                    | Keyword
subsection.displayName             | Keyword
subsection.displayName.contains    | Text
subsection.name                    | Keyword
subsection.uri                     | Keyword
summary                            | Text
timesTags.displayName              | Keyword
timesTags.type                     | Keyword
timesTags.uri                      | Keyword
timesTags.vernacular               | Keyword
timesTag.location                  | Keyword
timesTag.location.contains         | Text
timesTag.organization              | Keyword
timesTag.organization.contains     | Text
timesTag.person                    | Keyword
timesTag.person.contains           | Text
timesTag.subject                   | Keyword
timesTag.subject.contains          | Text
timesTag.title                     | Keyword
timesTag.title.contains            | Text
tone                               | Keyword
typeOfMaterials                    | Keyword
type                               | Keyword
uri                                | Keyword
url                                | Keyword

##### Article Specific Filters

Field                                     | Type
----------------------------------------- | -------
Article.body                              | Text
Article.dateline.renderedDateline         | Text
Article.printInformation.edition          | Keyword
Article.printInformation.headline         | Text
Article.printInformation.illustrationText | Keyword
Article.printInformation.page             | Keyword
Article.printInformation.reconciled       | Boolean
Article.printInformation.section          | Keyword
Article.wordCount                         | Integer

##### Interactive Specific Filters

Field                                         | Type
--------------------------------------------- | -------
Interactive.printInformation.edition          | Keyword
Interactive.printInformation.headline         | Text
Interactive.printInformation.illustrationText | Keyword
Interactive.printInformation.page             | Keyword
Interactive.printInformation.reconciled       | Boolean
Interactive.printInformation.section          | Keyword
Interactive.textFormat.unformattedText        | Text

##### Desk Values (partial list)

* Arts&Leisure
* BookReview
* Business
* Climate
* Corrections
* Culture
* Dining
* Español
* Express
* Foreign
* Games
* Graphics
* Learning
* Letters
* Magazine
* Metro
* NYTNow
* National
* Obits
* OpEd
* Podcasts
* Politics
* RealEstate
* Science
* Styles
* Summary
* SundayBusiness
* TStyle
* Travel
* Washington
* Weather
* Weekend
* Well

##### Section Names (partial list)

* Arts
* Books
* Briefing
* Climate
* Corrections
* En español
* Fashion
* Food
* Gameplay
* Guide
* Headway
* Health
* Home Page
* Job Market
* Lens
* Magazine
* Movies
* Multimedia/Photos
* New York
* Obituaries
* Opinion
* Parenting
* Podcasts
* Reader Center
* Real Estate
* Science
* Smarter Living
* Sports
* Style
* Sunday Review
* T Brand
* T Magazine
* The Learning Network
* The New York Times Presents
* The Upshot
* The Weekly
* Theater
* Times Insider
* Today's Paper
* Travel
* U.S.
* Universal
* Well
* World
* Your Money

##### Type of Material Values

* Addendum
* An Analysis
* An Appraisal
* Archives
* Article
* Banner
* Biography
* Birth Notice
* Blog
* Brief
* Caption
* Chronology
* Column
* Correction
* Economic Analysis
* Editorial
* Editorial Cartoon
* Editors' Note
* First Chapter
* Front Page
* Glossary
* Interactive Feature
* Interactive Graphic
* Interview
* Letter
* List
* Marriage Announcement
* Military Analysis
* News
* News Analysis
* Newsletter
* Obituary
* Obituary (Obit)
* Op-Ed
* Paid Death Notice
* Postscript
* Premium
* Question
* Quote
* Recipe
* Review
* Schedule
* SectionFront
* Series
* Slideshow
* Special Report
* Statistics
* Summary
* Text
* Video
* Web Log, The Books API provides information about books on [The New York Times Best Sellers lists](https://www.nytimes.com/books/best-sellers/).
  Some lists are weekly (e.g. hardcover fiction) and some lists are monthly (e.g. audio fiction). New lists are published on the web on Wednesday around 7pm eastern time. They show up in print eleven days later in [The New York Times Book Review](https://www.nytimes.com/section/books/review).

The Book API provides two services:

* an overview service to get all the Best Sellers lists for a given week, and
* a list service to get one specific Best Sellers list for a given week or month depending on the list type.

#### Example Calls

- <https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=yourkey>
- <https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=yourkey&published_date=2025-05-04>
- <https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=yourkey>
- <https://api.nytimes.com/svc/books/v3/lists/2025-05-04/hardcover-fiction.json?api-key=yourkey>

### Recent API Changes

**Note:** On May 15, 2025 the Books API changed.

- The list and overview services return the full list of books, so pagination is no longer required.
- The book reviews service was removed. Use the [Article Search API](https://developer.nytimes.com/docs/articlesearch-product/1/overview) instead.
- The best-sellers history service was removed.
- The list names service was removed.
- The v2 version of the services were removed.
- The services XML response format is deprecated.
- If you find issues, please email <code@nytimes.com>.

### Usage

The overview service contains all the lists and all their books for a given week. So you only need to make 1 call to get a week's worth of data and 52 calls to get a year's worth data. You can use this to populate a local database on your side. Once populated you would only need to make 1 call a week to keep it up-to-date. New lists come out at around 7pm on Wednesday eastern time.

If you call the overview endpoint with no date, it will return the current lists. In the response it has the publish date of the previous list, so you can use that to walk through all the weeks.

- <https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=yourkey>
- <https://api.nytimes.com/svc/books/v3/lists/overview.json?published_date=2025-05-18&api-key=yourkey>
- <https://api.nytimes.com/svc/books/v3/lists/overview.json?published_date=2025-05-11&api-key=yourkey>

Currently we are in the process of backfilling the data, so we only have lists from 2017 to today. We will be adding lists from June 2008 until today soon.

### Best Sellers List Service

The `lists/{date}/{name}.json` service returns the books on the Best Sellers list for the specified date and list name. The date is when the list was or will be in print, which is eleven days after it is first on the web.

```
/lists/2025-05-04/hardcover-fiction.json
```

Use "current" for {date} to get the latest list.

```
/lists/current/hardcover-fiction.json
```

#### Example Calls

- <https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=yourkey>
- <https://api.nytimes.com/svc/books/v3/lists/2025-05-04/hardcover-fiction.json?api-key=yourkey>

### Best Sellers Overview Service

The `lists/overview.json` service returns all the Best Sellers lists and their books for a specified print date. If no date is specified it returns the most current lists.

```
/lists/overview.json
/lists/overview.json?published_date={date}
```

#### Example Calls

- <https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=yourkey>
- <https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=yourkey&published_date=2025-05-04>, Provides services for getting the most popular articles on NYTimes.com based on emails, shares, or views.

Get most emailed articles for the last day:

```
/emailed/1.json
```

Get most shared articles on Facebook for the last day:

```
/shared/1/facebook.json
```

Get most viewed articles for the last seven days:

```
/viewed/7.json
```

### Example Calls

```
https://api.nytimes.com/svc/mostpopular/v2/emailed/7.json?api-key=yourkey
```

```
https://api.nytimes.com/svc/mostpopular/v2/shared/1/facebook.json?api-key=yourkey
```

```
https://api.nytimes.com/svc/mostpopular/v2/viewed/1.json?api-key=yourkey
```, The RSS feeds return articles ranked on the section fronts (Arts, HomePage, World, ...).
```

/{section}.xml

```
No API key is required to call the RSS feeds.
You can call the RSS feeds on rss.nytimes.com.

## Example Calls
```

https://rss.nytimes.com/services/xml/rss/nyt/Arts.xml
https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml

```
## Sections
* [Africa](https://rss.nytimes.com/services/xml/rss/nyt/Africa.xml)
* [Americas](https://rss.nytimes.com/services/xml/rss/nyt/Americas.xml)
* [ArtandDesign](https://rss.nytimes.com/services/xml/rss/nyt/ArtandDesign.xml)
* [Arts](https://rss.nytimes.com/services/xml/rss/nyt/Arts.xml)
* [AsiaPacific](https://rss.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml)
* [Automobiles](https://rss.nytimes.com/services/xml/rss/nyt/Automobiles.xml)
* [Baseball](https://rss.nytimes.com/services/xml/rss/nyt/Baseball.xml)
* [Books/Review](https://rss.nytimes.com/services/xml/rss/nyt/Books/Review.xml)
* [Business](https://rss.nytimes.com/services/xml/rss/nyt/Business.xml)
* [Climate](https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml)
* [CollegeBasketball](https://rss.nytimes.com/services/xml/rss/nyt/CollegeBasketball.xml)
* [CollegeFootball](https://rss.nytimes.com/services/xml/rss/nyt/CollegeFootball.xml)
* [Dance](https://rss.nytimes.com/services/xml/rss/nyt/Dance.xml)
* [Dealbook](https://rss.nytimes.com/services/xml/rss/nyt/Dealbook.xml)
* [DiningandWine](https://rss.nytimes.com/services/xml/rss/nyt/DiningandWine.xml)
* [Economy](https://rss.nytimes.com/services/xml/rss/nyt/Economy.xml)
* [Education](https://rss.nytimes.com/services/xml/rss/nyt/Education.xml)
* [EnergyEnvironment](https://rss.nytimes.com/services/xml/rss/nyt/EnergyEnvironment.xml)
* [Europe](https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml)
* [FashionandStyle](https://rss.nytimes.com/services/xml/rss/nyt/FashionandStyle.xml)
* [Golf](https://rss.nytimes.com/services/xml/rss/nyt/Golf.xml)
* [Health](https://rss.nytimes.com/services/xml/rss/nyt/Health.xml)
* [Hockey](https://rss.nytimes.com/services/xml/rss/nyt/Hockey.xml)
* [HomePage](https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml)
* [Jobs](https://rss.nytimes.com/services/xml/rss/nyt/Jobs.xml)
* [Lens](https://rss.nytimes.com/services/xml/rss/nyt/Lens.xml)
* [MediaandAdvertising](https://rss.nytimes.com/services/xml/rss/nyt/MediaandAdvertising.xml)
* [MiddleEast](https://rss.nytimes.com/services/xml/rss/nyt/MiddleEast.xml)
* [MostEmailed](https://rss.nytimes.com/services/xml/rss/nyt/MostEmailed.xml)
* [MostShared](https://rss.nytimes.com/services/xml/rss/nyt/MostShared.xml)
* [MostViewed](https://rss.nytimes.com/services/xml/rss/nyt/MostViewed.xml)
* [Movies](https://rss.nytimes.com/services/xml/rss/nyt/Movies.xml)
* [Music](https://rss.nytimes.com/services/xml/rss/nyt/Music.xml)
* [NYRegion](https://rss.nytimes.com/services/xml/rss/nyt/NYRegion.xml)
* [Obituaries](https://rss.nytimes.com/services/xml/rss/nyt/Obituaries.xml)
* [PersonalTech](https://rss.nytimes.com/services/xml/rss/nyt/PersonalTech.xml)
* [Politics](https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml)
* [ProBasketball](https://rss.nytimes.com/services/xml/rss/nyt/ProBasketball.xml)
* [ProFootball](https://rss.nytimes.com/services/xml/rss/nyt/ProFootball.xml)
* [RealEstate](https://rss.nytimes.com/services/xml/rss/nyt/RealEstate.xml)
* [Science](https://rss.nytimes.com/services/xml/rss/nyt/Science.xml)
* [SmallBusiness](https://rss.nytimes.com/services/xml/rss/nyt/SmallBusiness.xml)
* [Soccer](https://rss.nytimes.com/services/xml/rss/nyt/Soccer.xml)
* [Space](https://rss.nytimes.com/services/xml/rss/nyt/Space.xml)
* [Sports](https://rss.nytimes.com/services/xml/rss/nyt/Sports.xml)
* [SundayBookReview](https://rss.nytimes.com/services/xml/rss/nyt/SundayBookReview.xml)
* [Sunday-Review](https://rss.nytimes.com/services/xml/rss/nyt/Sunday-Review.xml)
* [Technology](https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml)
* [Television](https://rss.nytimes.com/services/xml/rss/nyt/Television.xml)
* [Tennis](https://rss.nytimes.com/services/xml/rss/nyt/Tennis.xml)
* [Theater](https://rss.nytimes.com/services/xml/rss/nyt/Theater.xml)
* [TMagazine](https://rss.nytimes.com/services/xml/rss/nyt/TMagazine.xml)
* [Travel](https://rss.nytimes.com/services/xml/rss/nyt/Travel.xml)
* [Upshot](https://rss.nytimes.com/services/xml/rss/nyt/Upshot.xml)
* [US](https://rss.nytimes.com/services/xml/rss/nyt/US.xml)
* [Weddings](https://rss.nytimes.com/services/xml/rss/nyt/Weddings.xml)
* [Well](https://rss.nytimes.com/services/xml/rss/nyt/Well.xml)
* [World](https://rss.nytimes.com/services/xml/rss/nyt/World.xml)
* [YourMoney](https://rss.nytimes.com/services/xml/rss/nyt/YourMoney.xml), The Top Stories API returns an array of articles currently on the specified section (arts, business, ...).
```

/{section}.json

```
Use home to get articles currently on the homepage.
```

/home.json

```
The possible section value are: _arts, automobiles, books/review, business, fashion, food, health, home, insider, magazine, movies, nyregion, obituaries, opinion, politics, realestate, science, sports, sundayreview, technology, theater, t-magazine, travel, upshot, us, and world_.

## Example Calls
```

https://api.nytimes.com/svc/topstories/v2/arts.json?api-key=yourkey
https://api.nytimes.com/svc/topstories/v2/home.json?api-key=yourkey
https://api.nytimes.com/svc/topstories/v2/science.json?api-key=yourkey
https://api.nytimes.com/svc/topstories/v2/us.json?api-key=yourkey
https://api.nytimes.com/svc/topstories/v2/world.json?api-key=yourkey

```

```

## Building

### Requirements

The SDK relies on **Node.js** and **npm** (to resolve dependencies). It also requires **Typescript version >=4.1**. You can download and install Node.js and [npm](https://www.npmjs.com/) from [the official Node.js website](https://nodejs.org/en/download/).

> **NOTE:** npm is installed by default when Node.js is installed.

### Verify Successful Installation

Run the following commands in the command prompt or shell of your choice to check if Node.js and npm are successfully installed:

* Node.js: `node --version`

* npm: `npm --version`

![Version Check](https://apidocs.io/illustration/typescript?workspaceFolder=Nytimes&step=versionCheck)

### Install Dependencies

- To resolve all dependencies, go to the **SDK root directory** and run the following command with npm:

```bash
npm install
```

- This will install all dependencies in the **node_modules** folder.

![Resolve Dependencies](https://apidocs.io/illustration/typescript?workspaceFolder=Nytimes&workspaceName=nytimeslib&step=resolveDependency)

## Installation

The following section explains how to use the generated library in a new project.

### 1. Initialize the Node Project

- Open an IDE/text editor for JavaScript like Visual Studio Code. The basic workflow presented here is also applicable if you prefer using a different editor or IDE.

- Click on **File** and select **Open Folder**. Select an empty folder of your project, the folder will become visible in the sidebar on the left.

![Open Folder](https://apidocs.io/illustration/typescript?step=openProject)

- To initialize the Node project, click on **Terminal** and select **New Terminal**. Execute the following command in the terminal:

```bash
npm init --y
```

![Initialize the Node Project](https://apidocs.io/illustration/typescript?step=initializeProject)

### 2. Add Dependencies to the Client Library

- The created project manages its dependencies using its `package.json` file. In order to add a dependency on the *nytimesLib* client library, double click on the `package.json` file in the bar on the left and add the dependency to the package in it.

![Add Nytimeslib Dependency](https://apidocs.io/illustration/typescript?workspaceFolder=Nytimes&workspaceName=nytimeslib&step=importDependency)

- To install the package in the project, run the following command in the terminal:

```bash
npm install
```

![Install Nytimeslib Dependency](https://apidocs.io/illustration/typescript?step=installDependency)

## Initialize the API Client

**_Note:_** Documentation for the client can be found [here.](doc/client.md)

The following parameters are configurable for the API Client:

| Parameter | Type | Description |
|  --- | --- | --- |
| environment | [`Environment`](README.md#environments) | The API environment. <br> **Default: `Environment.Production`** |
| timeout | `number` | Timeout for API calls.<br>*Default*: `30000` |
| httpClientOptions | [`Partial<HttpClientOptions>`](doc/http-client-options.md) | Stable configurable http client options. |
| unstableHttpClientOptions | `any` | Unstable configurable http client options. |
| logging | [`PartialLoggingOptions`](doc/partial-logging-options.md) | Logging Configuration to enable logging |
| customQueryAuthenticationCredentials | [`CustomQueryAuthenticationCredentials`](doc/auth/custom-query-parameter.md) | The credential object for customQueryAuthentication |

The API client can be initialized as follows:

### Code-Based Client Initialization

```ts
import { Client, Environment, LogLevel } from 'nytimeslib';

const client = new Client({
  customQueryAuthenticationCredentials: {
    'api-key': 'api-key'
  },
  timeout: 30000,
  environment: Environment.Production,
  logging: {
    logLevel: LogLevel.Info,
    logRequest: {
      logBody: true
    },
    logResponse: {
      logHeaders: true
    }
  },
});
```

### Configuration-Based Client Initialization

```ts
import * as path from 'path';
import * as fs from 'fs';
import { Client } from 'nytimeslib';

// Provide absolute path for the configuration file
const absolutePath = path.resolve('./config.json');

// Read the configuration file content
const fileContent = fs.readFileSync(absolutePath, 'utf-8');

// Initialize client from JSON configuration content
const client = Client.fromJsonConfig(fileContent);
```

See the [Configuration-Based Client Initialization](doc/configuration-based-client-initialization.md) section for details.

### Environment-Based Client Initialization

```ts
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';
import { Client } from 'nytimeslib';

// Optional - Provide absolute path for the .env file
const absolutePath = path.resolve('./.env');

if (fs.existsSync(absolutePath)) {
  // Load environment variables from .env file
  dotenv.config({ path: absolutePath, override: true });
}

// Initialize client using environment variables
const client = Client.fromEnvironment(process.env);
```

See the [Environment-Based Client Initialization](doc/environment-based-client-initialization.md) section for details.

## Environments

The SDK can be configured to use a different environment for making API calls. Available environments are:

### Fields

| Name | Description |
|  --- | --- |
| Production | **Default** |

## Authorization

This API uses the following authentication schemes.

* [`apikey (Custom Query Parameter)`](doc/auth/custom-query-parameter.md)

## List of APIs

* [API](doc/controllers/api.md)
* [Most Popular](doc/controllers/most-popular.md)
* [Archive](doc/controllers/archive.md)
* [Search](doc/controllers/search.md)
* [RSS](doc/controllers/rss.md)
* [Stories](doc/controllers/stories.md)

## SDK Infrastructure

### Configuration

* [HttpClientOptions](doc/http-client-options.md)
* [RetryConfiguration](doc/retry-configuration.md)
* [ProxySettings](doc/proxy-settings.md)
* [Configuration-Based Client Initialization](doc/configuration-based-client-initialization.md)
* [Environment-Based Client Initialization](doc/environment-based-client-initialization.md)
* [PartialLoggingOptions](doc/partial-logging-options.md)
* [PartialRequestLoggingOptions](doc/partial-request-logging-options.md)
* [PartialResponseLoggingOptions](doc/partial-response-logging-options.md)
* [LoggerInterface](doc/logger-interface.md)

### HTTP

* [HttpRequest](doc/http-request.md)

### Utilities

* [ApiResponse](doc/api-response.md)
* [ApiError](doc/api-error.md)

