/**
 * Where the app downloads today's news from. The GitHub Action in
 * .github/workflows/news-feed.yml rewrites this file once or twice a day.
 * HEAD means "the repository's default branch".
 */
export const NEWS_FEED_URL =
  'https://raw.githubusercontent.com/Rytourios/HistoryScrolling-/HEAD/feed/news.json';
