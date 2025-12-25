import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000/api';

class LaravelApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
  }

  // Get all articles
  async getAllArticles() {
    try {
      const response = await this.client.get('/articles');
      return response.data;
    } catch (error) {
      console.error('Error fetching articles:', error.message);
      throw error;
    }
  }

  // Get latest article
  async getLatestArticle() {
    try {
      const response = await this.getAllArticles();
      if (response.success && response.data.length > 0) {
        // Sort by ID descending to get latest
        const latest = response.data.sort((a, b) => b.id - a.id)[0];
        return latest;
      }
      return null;
    } catch (error) {
      console.error('Error fetching latest article:', error.message);
      throw error;
    }
  }

  // Get article by ID
  async getArticleById(id) {
    try {
      const response = await this.client.get(`/articles/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching article ${id}:`, error.message);
      throw error;
    }
  }

  // Create new article
  async createArticle(articleData) {
    try {
      const response = await this.client.post('/articles', articleData);
      return response.data;
    } catch (error) {
      console.error('Error creating article:', error.message);
      throw error;
    }
  }

  // Update article
  async updateArticle(id, articleData) {
    try {
      const response = await this.client.put(`/articles/${id}`, articleData);
      return response.data;
    } catch (error) {
      console.error(`Error updating article ${id}:`, error.message);
      throw error;
    }
  }
}

export default new LaravelApiService();