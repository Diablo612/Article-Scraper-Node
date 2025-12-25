import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GOOGLE_API_KEY;
const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;

async function testSearch() {
  try {
    const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
      params: {
        key: apiKey,
        cx: searchEngineId,
        q: 'chatbots'
      }
    });
    
    console.log('✅ Google Search API working!');
    console.log('Found results:', response.data.items?.length || 0);
    console.log('First result:', response.data.items?.[0]?.title);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

testSearch();