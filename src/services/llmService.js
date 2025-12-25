import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

class LLMService {
  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY
    });
  }

  async optimizeArticle(originalArticle, referenceArticles) {
    try {
      console.log('🤖 Optimizing article with AI...');

      const prompt = this.buildPrompt(originalArticle, referenceArticles);

      const message = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const optimizedContent = message.content[0].text;
      console.log('✅ Article optimized successfully');

      return this.parseOptimizedArticle(optimizedContent, referenceArticles);

    } catch (error) {
      console.error('Error optimizing article:', error.message);
      throw error;
    }
  }
  
  buildPrompt(originalArticle, referenceArticles) {
    return `You are an expert content writer and SEO specialist. Your task is to rewrite and improve an article based on successful reference articles.

ORIGINAL ARTICLE:
Title: ${originalArticle.title}
Content: ${originalArticle.description || 'No description provided'}

REFERENCE ARTICLES (Top-ranking on Google):

Article 1:
Title: ${referenceArticles[0].title}
URL: ${referenceArticles[0].url}
Content: ${referenceArticles[0].content.substring(0, 2000)}

Article 2:
Title: ${referenceArticles[1]?.title || 'N/A'}
URL: ${referenceArticles[1]?.url || 'N/A'}
Content: ${referenceArticles[1]?.content.substring(0, 2000) || 'N/A'}

TASK:
Rewrite the original article by:
1. Analyzing the structure, tone, and formatting of the reference articles
2. Adopting similar writing style and content organization
3. Making it comprehensive, engaging, and SEO-friendly
4. Keeping the core topic of the original article
5. Using clear headings, subheadings, and bullet points where appropriate
6. Making it 500-800 words

IMPORTANT: 
- Maintain originality - don't copy text directly
- Keep the same topic as the original article
- Make it informative and valuable
- Use professional business tone
- Include relevant examples

Return ONLY the rewritten article content without any preamble or meta-commentary.`;
  }

  parseOptimizedArticle(content, referenceArticles) {
    // Add references section at the end
    const references = `

---

## References

This article was informed by insights from the following sources:

1. [${referenceArticles[0].title}](${referenceArticles[0].url})
2. [${referenceArticles[1]?.title || 'Additional Resource'}](${referenceArticles[1]?.url || '#'})

---

*Article optimized using AI-powered content analysis and SEO best practices.*`;

    return {
      content: content.trim() + references,
      wordCount: content.split(/\s+/).length,
      references: referenceArticles.map(ref => ({
        title: ref.title,
        url: ref.url
      }))
    };
  }
}

export default new LLMService();