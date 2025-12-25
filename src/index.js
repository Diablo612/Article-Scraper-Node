import dotenv from 'dotenv';
import laravelApi from './services/laravelApi.js';
import googleSearch from './services/googleSearch.js';
import webScraper from './services/webScraper.js';
import llmService from './services/llmService.js';
import logger from './utils/logger.js';

dotenv.config();

class ArticleOptimizer {
  async run() {
    try {
      console.log('\n🚀 Article Optimizer Started\n');
      console.log('='.repeat(50));

      // Step 1: Fetch latest article from Laravel API
      logger.step(1, 6, 'Fetching latest article from Laravel API');
      const latestArticle = await laravelApi.getLatestArticle();
      
      if (!latestArticle) {
        logger.error('No articles found in Laravel API');
        return;
      }

      logger.success(`Found article: "${latestArticle.title}"`);
      console.log(`   URL: ${latestArticle.url}`);
      console.log(`   Author: ${latestArticle.author || 'Unknown'}`);

      // Step 2: Search Google for similar articles
      logger.step(2, 6, 'Searching Google for top-ranking articles');
      const searchQuery = latestArticle.title;
      const searchResults = await googleSearch.searchArticles(searchQuery, 2);

      if (searchResults.length === 0) {
        logger.error('No search results found');
        return;
      }

      searchResults.forEach((result, index) => {
        console.log(`   ${index + 1}. ${result.title}`);
        console.log(`      ${result.url}`);
      });

      // Step 3: Scrape content from reference articles
      logger.step(3, 6, 'Scraping content from reference articles');
      const scrapedArticles = await webScraper.scrapeMultipleArticles(
        searchResults.map(r => r.url)
      );

      scrapedArticles.forEach((article, index) => {
        console.log(`   Article ${index + 1}: ${article.wordCount} words`);
      });

      // Step 4: Optimize article using LLM
      logger.step(4, 6, 'Optimizing article with AI (Claude)');
      const optimizedArticle = await llmService.optimizeArticle(
        latestArticle,
        scrapedArticles
      );

      logger.success(`Generated ${optimizedArticle.wordCount} words`);

      // Step 5: Create new article with optimized content
      logger.step(5, 6, 'Publishing optimized article to Laravel API');
      
      const newArticleData = {
        title: `${latestArticle.title} - Optimized`,
        description: optimizedArticle.content,
        url: `${latestArticle.url}-optimized-${Date.now()}`,
        image_url: latestArticle.image_url,
        author: 'AI Content Optimizer',
        published_date: new Date().toISOString().split('T')[0],
        tags: [
          ...(latestArticle.tags || []),
          'AI-Optimized',
          'SEO-Enhanced'
        ]
      };

      const result = await laravelApi.createArticle(newArticleData);

      // Step 6: Display results
      logger.step(6, 6, 'Process Complete!');
      console.log('\n' + '='.repeat(50));
      logger.success('Article optimization completed successfully!');
      console.log('\nOptimized Article Details:');
      console.log(`   ID: ${result.data.id}`);
      console.log(`   Title: ${result.data.title}`);
      console.log(`   Word Count: ${optimizedArticle.wordCount}`);
      console.log(`   References: ${optimizedArticle.references.length}`);
      console.log('\nReferences:');
      optimizedArticle.references.forEach((ref, index) => {
        console.log(`   ${index + 1}. ${ref.title}`);
        console.log(`      ${ref.url}`);
      });
      console.log('\n' + '='.repeat(50));

    } catch (error) {
      logger.error('Fatal error in article optimizer:', error);
      process.exit(1);
    }
  }
}

// Run the optimizer
const optimizer = new ArticleOptimizer();
optimizer.run();