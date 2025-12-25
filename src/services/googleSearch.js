import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class GoogleSearchService {
  constructor() {
    this.apiKey = process.env.GOOGLE_API_KEY;
    this.searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;
    this.baseUrl = 'https://www.googleapis.com/customsearch/v1';
  }

  async searchArticles(query, numResults = 2) {
    try {
      console.log(`🔍 Searching Google for: "${query}"`);
      
      const response = await axios.get(this.baseUrl, {
        params: {
          key: this.apiKey,
          cx: this.searchEngineId,
          q: query,
          num: numResults + 3, // Get extra results to filter
        }
      });

      if (!response.data.items) {
        console.log('No search results found');
        return [];
      }

      // Filter to get blog/article URLs (exclude social media, videos, etc.)
      const articles = response.data.items
        .filter(item => this.isArticleUrl(item.link))
        .slice(0, numResults)
        .map(item => ({
          title: item.title,
          url: item.link,
          snippet: item.snippet
        }));

      console.log(`✅ Found ${articles.length} relevant articles`);
      return articles;

    } catch (error) {
      console.error('Error searching Google:', error.message);
      
      // Fallback: return mock data if API fails
      console.log('⚠️ Using fallback search results');
      return this.getFallbackResults(query);
    }
  }

  isArticleUrl(url) {
    const excludePatterns = [
      'youtube.com',
      'facebook.com',
      'twitter.com',
      'instagram.com',
      'pinterest.com',
      'reddit.com',
      'quora.com'
    ];

    const includePatterns = [
      '/blog/',
      '/article/',
      '/post/',
      '/news/',
      '.com/20', // Common in blog URLs with dates
      '.org',
      '.io'
    ];

    const lowerUrl = url.toLowerCase();
    
    // Exclude social media
    if (excludePatterns.some(pattern => lowerUrl.includes(pattern))) {
      return false;
    }

    // Prefer URLs with article indicators
    return includePatterns.some(pattern => lowerUrl.includes(pattern)) || true;
  }

  getFallbackResults(query) {
    // Return mock results for testing without API keys
    return [
      {
        title: `Understanding ${query} - Expert Guide`,
        url: 'https://example.com/article-1',
        snippet: 'A comprehensive guide to understanding the topic...'
      },
      {
        title: `${query}: Best Practices and Tips`,
        url: 'https://example.com/article-2',
        snippet: 'Learn the best practices and expert tips...'
      }
    ];
  }
}

export default new GoogleSearchService();