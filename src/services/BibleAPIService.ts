export interface BibleVerse {
  reference: string;
  text: string;
  translation: string;
}

export interface BibleSearchResult {
  verses: BibleVerse[];
  total: number;
}

export class BibleAPIService {
  // Free API that doesn't require keys
  static async searchBibleAPI(query: string): Promise<BibleVerse[]> {
    try {
      // bible-api.com supports KJV searches
      const response = await fetch(`https://bible-api.com/${encodeURIComponent(query)}`);
      if (!response.ok) return [];
      
      const data = await response.json();
      
      if (data.verses) {
        return data.verses.map((verse: any) => ({
          reference: `${verse.book_name} ${verse.chapter}:${verse.verse}`,
          text: verse.text,
          translation: 'KJV'
        }));
      } else if (data.text) {
        return [{
          reference: data.reference,
          text: data.text,
          translation: 'KJV'
        }];
      }
      
      return [];
    } catch (error) {
      console.error('Bible API error:', error);
      return [];
    }
  }

  // Get.Bible API (free, no key required)
  static async searchGetBible(query: string): Promise<BibleVerse[]> {
    try {
      // Get.Bible has a simple search endpoint
      const response = await fetch(`https://getbible.net/json?passage=${encodeURIComponent(query)}&version=kjv`);
      if (!response.ok) return [];
      
      const data = await response.json();
      const results: BibleVerse[] = [];
      
      if (data.book && data.book.length > 0) {
        data.book.forEach((book: any) => {
          if (book.chapter) {
            Object.values(book.chapter).forEach((chapter: any) => {
              if (chapter.verse) {
                Object.values(chapter.verse).forEach((verse: any) => {
                  results.push({
                    reference: `${data.book_name} ${chapter.chapter_nr}:${verse.verse_nr}`,
                    text: verse.verse,
                    translation: 'KJV'
                  });
                });
              }
            });
          }
        });
      }
      
      return results;
    } catch (error) {
      console.error('Get.Bible API error:', error);
      return [];
    }
  }

  // Sefaria API (free for public domain texts)
  static async searchSefaria(query: string): Promise<BibleVerse[]> {
    try {
      const response = await fetch(`https://www.sefaria.org/api/search-text?q=${encodeURIComponent(query)}&limit=5`);
      if (!response.ok) return [];
      
      const data = await response.json();
      const results: BibleVerse[] = [];
      
      if (data.hits) {
        data.hits.forEach((hit: any) => {
          results.push({
            reference: hit.ref,
            text: hit.text,
            translation: 'Sefaria'
          });
        });
      }
      
      return results;
    } catch (error) {
      console.error('Sefaria API error:', error);
      return [];
    }
  }

  // Combine all free API results
  static async searchAllFreeAPIs(query: string): Promise<BibleVerse[]> {
    try {
      const [bibleApiResults, sefariaResults] = await Promise.allSettled([
        this.searchBibleAPI(query),
        this.searchSefaria(query)
      ]);

      const allResults: BibleVerse[] = [];
      
      if (bibleApiResults.status === 'fulfilled') {
        allResults.push(...bibleApiResults.value);
      }
      
      if (sefariaResults.status === 'fulfilled') {
        allResults.push(...sefariaResults.value);
      }

      return allResults;
    } catch (error) {
      console.error('Bible search error:', error);
      return [];
    }
  }
}