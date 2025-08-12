import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, apiType } = await req.json();
    
    if (!query) {
      throw new Error('Query parameter is required');
    }

    const API_BIBLE_KEY = Deno.env.get('API_BIBLE_KEY');
    const BIBLE_BRAIN_KEY = Deno.env.get('BIBLE_BRAIN_KEY');
    const GOOGLE_SEARCH_API_KEY = Deno.env.get('GOOGLE_SEARCH_API_KEY');
    const GOOGLE_SEARCH_ENGINE_ID = Deno.env.get('GOOGLE_SEARCH_ENGINE_ID');

    let results = [];

    switch (apiType) {
      case 'api-bible':
        if (API_BIBLE_KEY) {
          results = await searchAPIBible(query, API_BIBLE_KEY);
        }
        break;
      case 'bible-brain':
        if (BIBLE_BRAIN_KEY) {
          results = await searchBibleBrain(query, BIBLE_BRAIN_KEY);
        }
        break;
      case 'google':
        if (GOOGLE_SEARCH_API_KEY && GOOGLE_SEARCH_ENGINE_ID) {
          results = await searchGoogle(query, GOOGLE_SEARCH_API_KEY, GOOGLE_SEARCH_ENGINE_ID);
        }
        break;
      default:
        // Search multiple sources
        const [apiBibleResults, bibleBrainResults, googleResults] = await Promise.allSettled([
          API_BIBLE_KEY ? searchAPIBible(query, API_BIBLE_KEY) : Promise.resolve([]),
          BIBLE_BRAIN_KEY ? searchBibleBrain(query, BIBLE_BRAIN_KEY) : Promise.resolve([]),
          GOOGLE_SEARCH_API_KEY && GOOGLE_SEARCH_ENGINE_ID ? searchGoogle(query, GOOGLE_SEARCH_API_KEY, GOOGLE_SEARCH_ENGINE_ID) : Promise.resolve([])
        ]);

        if (apiBibleResults.status === 'fulfilled') {
          results.push(...apiBibleResults.value);
        }
        if (bibleBrainResults.status === 'fulfilled') {
          results.push(...bibleBrainResults.value);
        }
        if (googleResults.status === 'fulfilled') {
          results.push(...googleResults.value);
        }
    }

    return new Response(JSON.stringify({ results }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in bible-search function:', error);
    return new Response(JSON.stringify({ error: error.message, results: [] }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

async function searchAPIBible(query: string, apiKey: string) {
  try {
    // First, get available bibles
    const biblesResponse = await fetch('https://api.scripture.api.bible/v1/bibles', {
      headers: {
        'api-key': apiKey,
      },
    });

    if (!biblesResponse.ok) {
      throw new Error('Failed to fetch bibles from API.Bible');
    }

    const biblesData = await biblesResponse.json();
    const kjvBible = biblesData.data?.find((bible: any) => 
      bible.nameLocal?.toLowerCase().includes('king james') || 
      bible.abbreviation === 'KJV'
    );

    if (!kjvBible) {
      console.log('KJV not found, using first available bible');
    }

    const bibleId = kjvBible?.id || biblesData.data[0]?.id;

    if (!bibleId) {
      return [];
    }

    // Search for verses
    const searchResponse = await fetch(
      `https://api.scripture.api.bible/v1/bibles/${bibleId}/search?query=${encodeURIComponent(query)}&limit=10`,
      {
        headers: {
          'api-key': apiKey,
        },
      }
    );

    if (!searchResponse.ok) {
      throw new Error('Failed to search API.Bible');
    }

    const searchData = await searchResponse.json();
    
    return searchData.data?.verses?.map((verse: any) => ({
      reference: verse.reference,
      text: verse.text?.replace(/<[^>]*>/g, ''), // Remove HTML tags
      translation: kjvBible?.nameLocal || 'Unknown',
      source: 'API.Bible'
    })) || [];
  } catch (error) {
    console.error('API.Bible search error:', error);
    return [];
  }
}

async function searchBibleBrain(query: string, apiKey: string) {
  try {
    // Bible Brain API search
    const response = await fetch(
      `https://4.dbt.io/api/search?v=4&key=${apiKey}&query=${encodeURIComponent(query)}&dam_id=ENGESVN2DA&limit=10`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to search Bible Brain');
    }

    const data = await response.json();
    
    return data.data?.map((result: any) => ({
      reference: `${result.book_name} ${result.chapter}:${result.verse_start}`,
      text: result.verse_text,
      translation: 'ESV',
      source: 'Bible Brain'
    })) || [];
  } catch (error) {
    console.error('Bible Brain search error:', error);
    return [];
  }
}

async function searchGoogle(query: string, apiKey: string, searchEngineId: string) {
  try {
    console.log('Searching Google for:', query);
    
    // Add theological context to the search query
    const enhancedQuery = `${query} theology biblical scripture Christianity`;
    
    const response = await fetch(
      `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${searchEngineId}&q=${encodeURIComponent(enhancedQuery)}&num=5`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      console.error('Google Search API error:', response.status, response.statusText);
      return [];
    }

    const data = await response.json();
    console.log('Google Search results count:', data.items?.length || 0);
    
    return data.items?.map((item: any) => ({
      reference: item.title,
      text: item.snippet || 'No preview available',
      translation: 'External Source',
      source: 'Google Search',
      url: item.link,
      displayUrl: item.displayLink || new URL(item.link).hostname
    })) || [];
  } catch (error) {
    console.error('Google Search error:', error);
    return [];
  }
}