import { webSearch } from './web-search.js';

/**
 * Searches the web for recent news articles.
 * @param {string} query - The search query
 * @param {number} days - Number of days to look back (used to append to query if needed)
 */
export async function searchNews(query, days = 30) {
  // Append news context to ensure Tavily/Gemini returns recent articles
  const newsQuery = `${query} news recent developments last ${days} days`;
  const results = await webSearch(newsQuery, 5);
  
  return results.map(item => ({
    title: item.title,
    url: item.url,
    content: item.content,
    publishDate: item.publishDate,
    source: extractDomain(item.url)
  }));
}

// Helper to extract clean domain names from URLs for cleaner UI
function extractDomain(url) {
  try {
    const domain = new URL(url).hostname;
    return domain.replace('www.', '');
  } catch (e) {
    return 'Web Source';
  }
}
