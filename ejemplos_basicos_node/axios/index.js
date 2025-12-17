import axios from "axios";

async function searchWikipedia(query) {
  const url = 'https://en.wikipedia.org/w/api.php';

  try {
    const response = await axios.get(url, {
      params: {
        action: 'query',
        format: 'json',
        list: 'search',
        srsearch: query,
        utf8: 1
      },
      headers: {
        'User-Agent': 'MyWikipediaApp/1.0 (your-email@example.com)'
      }
    });

    const searchResults = response.data.query.search;

    console.log(`Results for "${query}":`);
    searchResults.forEach((result, index) => {
      console.log(`\n${index + 1}. ${result.title}`);
      console.log(result.snippet.replace(/<[^>]+>/g, '') + '...');
      console.log(`https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`);
    });

  } catch (error) {
    console.error('Error searching Wikipedia:', error.response?.status, error.message);
  }
}

searchWikipedia('Barcelona');
