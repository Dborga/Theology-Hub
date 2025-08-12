import { SearchResult } from "@/components/SearchResults";
import { BibleAPIService } from "@/services/BibleAPIService";
import { supabase } from "@/integrations/supabase/client";

// Predefined database of search results based on your content
const searchDatabase = {
  "sons of god": [
    {
      id: "gen6-sons",
      title: "Sons of God - Genesis 6:2",
      type: "verse" as const,
      content: "That the sons of God saw the daughters of men that they were fair; and they took them wives of all which they chose.",
      reference: "Genesis 6:2 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Greek Septuagint (LXX)", "1 Enoch"],
      crossRefs: ["Job 1:6", "Job 2:1", "Job 38:7", "Jude 1:6", "2 Peter 2:4"],
      internalPath: "/science-theology"
    },
    {
      id: "job1-sons",
      title: "Sons of God Present Before the Lord",
      type: "verse" as const,
      content: "Now there was a day when the sons of God came to present themselves before the LORD, and Satan came also among them.",
      reference: "Job 1:6 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Dead Sea Scrolls"],
      crossRefs: ["Genesis 6:2", "Job 2:1", "Job 38:7"]
    },
    {
      id: "enoch-watchers",
      title: "The Watchers in 1 Enoch",
      type: "source" as const,
      content: "And it came to pass when the children of men had multiplied that in those days were born unto them beautiful and comely daughters. And the angels, the children of the heaven, saw and lusted after them...",
      reference: "1 Enoch 6:1-2",
      sources: ["1 Enoch", "Book of Jubilees"],
      crossRefs: ["Genesis 6:1-4"],
      url: "https://www.sacred-texts.com/bib/boe/boe009.htm"
    }
  ],
  "nephilim": [
    {
      id: "gen6-nephilim",
      title: "The Nephilim Were Giants",
      type: "verse" as const,
      content: "There were giants in the earth in those days; and also after that, when the sons of God came in unto the daughters of men, and they bare children to them, the same became mighty men which were of old, men of renown.",
      reference: "Genesis 6:4 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Greek Septuagint (LXX)"],
      crossRefs: ["Numbers 13:33", "Deuteronomy 2:11", "Deuteronomy 3:11"],
      wordStudy: {
        strongsNumber: "H5303",
        originalWord: "נפילים",
        transliteration: "nephiylim",
        definition: "giants, the Nephilim (fallen ones)"
      },
      internalPath: "/science-theology"
    },
    {
      id: "num13-nephilim",
      title: "Nephilim in the Promised Land",
      type: "verse" as const,
      content: "And there we saw the giants, the sons of Anak, which come of the giants: and we were in our own sight as grasshoppers, and so we were in their sight.",
      reference: "Numbers 13:33 (KJV)",
      sources: ["Hebrew Bible (Masoretic)"],
      crossRefs: ["Genesis 6:4", "Deuteronomy 9:2"]
    }
  ],
  "book of jasher elephants": [
    {
      id: "jasher-transformation",
      title: "Giants Transformed into Animals",
      type: "source" as const,
      content: "And the sons of men in those days took from the cattle of the earth, the beasts of the field and the fowls of the air, and taught the mixture of animals of one species with the other...",
      reference: "Book of Jasher 4:18",
      sources: ["Book of Jasher", "Pseudepigrapha"],
      crossRefs: ["Genesis 6:1-4"],
      url: "https://www.sacred-texts.com/chr/apo/jasher/index.htm",
      internalPath: "/science-theology"
    }
  ],
  "hindu elephant gods": [
    {
      id: "ganesha-connection",
      title: "Ganesha - The Elephant-Headed God",
      type: "webpage" as const,
      content: "Ganesha, also spelled Ganesh, is one of the best-known and most worshipped deities in the Hindu pantheon. His elephant head makes him easy to identify...",
      reference: "Hindu Mythology",
      sources: ["Hindu Scriptures", "Comparative Mythology"],
      url: "https://en.wikipedia.org/wiki/Ganesha",
      internalPath: "/science-theology"
    }
  ],
  "azazel": [
    {
      id: "lev16-azazel",
      title: "The Scapegoat for Azazel",
      type: "verse" as const,
      content: "And Aaron shall cast lots upon the two goats; one lot for the LORD, and the other lot for the scapegoat.",
      reference: "Leviticus 16:8 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Greek Septuagint (LXX)"],
      crossRefs: ["Leviticus 16:10", "Leviticus 16:26"],
      wordStudy: {
        strongsNumber: "H5799",
        originalWord: "עזאזל",
        transliteration: "azazel",
        definition: "scapegoat, entire removal"
      }
    },
    {
      id: "enoch-azazel",
      title: "Azazel the Fallen Angel",
      type: "source" as const,
      content: "And Azazel taught men to make swords, and knives, and shields, and breastplates, and made known to them the metals of the earth...",
      reference: "1 Enoch 8:1",
      sources: ["1 Enoch", "Dead Sea Scrolls"],
      crossRefs: ["Leviticus 16:8-10"],
      url: "https://www.sacred-texts.com/bib/boe/boe011.htm"
    }
  ],
  "morning star": [
    {
      id: "isa14-lucifer",
      title: "How Art Thou Fallen, O Lucifer",
      type: "verse" as const,
      content: "How art thou fallen from heaven, O Lucifer, son of the morning! how art thou cut down to the ground, which didst weaken the nations!",
      reference: "Isaiah 14:12 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Greek Septuagint (LXX)"],
      crossRefs: ["Ezekiel 28:12-19", "Luke 10:18", "Revelation 22:16"],
      wordStudy: {
        strongsNumber: "H1966",
        originalWord: "הילל",
        transliteration: "heylel",
        definition: "shining one, morning star"
      }
    },
    {
      id: "rev22-morning-star",
      title: "Jesus as the Bright Morning Star",
      type: "verse" as const,
      content: "I Jesus have sent mine angel to testify unto you these things in the churches. I am the root and the offspring of David, and the bright and morning star.",
      reference: "Revelation 22:16 (KJV)",
      sources: ["Greek New Testament"],
      crossRefs: ["Isaiah 14:12", "2 Peter 1:19", "Revelation 2:28"]
    }
  ],
  "spirit of jealousy": [
    {
      id: "num5-jealousy",
      title: "The Spirit of Jealousy",
      type: "verse" as const,
      content: "And the spirit of jealousy come upon him, and he be jealous of his wife, and she be defiled: or if the spirit of jealousy come upon him, and he be jealous of his wife, and she be not defiled:",
      reference: "Numbers 5:14 (KJV)",
      sources: ["Hebrew Bible (Masoretic)"],
      crossRefs: ["Numbers 5:30", "Proverbs 6:34"],
      wordStudy: {
        strongsNumber: "H7307",
        originalWord: "רוח",
        transliteration: "ruach",
        definition: "breath, wind, spirit"
      }
    }
  ],
  "psalm 82 elohim": [
    {
      id: "ps82-gods",
      title: "I Have Said, Ye Are Gods",
      type: "verse" as const,
      content: "I have said, Ye are gods; and all of you are children of the most High. But ye shall die like men, and fall like one of the princes.",
      reference: "Psalm 82:6-7 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Dead Sea Scrolls"],
      crossRefs: ["John 10:34-36", "Deuteronomy 32:8"],
      wordStudy: {
        strongsNumber: "H430",
        originalWord: "אלהים",
        transliteration: "elohim",
        definition: "God, gods, divine beings"
      }
    }
  ],
  "giants": [
    {
      id: "goliath",
      title: "Goliath of Gath",
      type: "verse" as const,
      content: "And there went out a champion out of the camp of the Philistines, named Goliath, of Gath, whose height was six cubits and a span.",
      reference: "1 Samuel 17:4 (KJV)",
      sources: ["Hebrew Bible (Masoretic)"],
      crossRefs: ["1 Chronicles 20:4-8", "2 Samuel 21:16-22"],
      internalPath: "/science-theology"
    }
  ],
  "watchers": [
    {
      id: "dan4-watchers",
      title: "The Watchers and Holy Ones",
      type: "verse" as const,
      content: "I saw in the visions of my head upon my bed, and, behold, a watcher and an holy one came down from heaven;",
      reference: "Daniel 4:13 (KJV)",
      sources: ["Hebrew Bible (Masoretic)", "Aramaic sections"],
      crossRefs: ["Daniel 4:17", "Daniel 4:23"],
      internalPath: "/science-theology"
    }
  ]
};

export class ScriptureSearchService {
  static async search(query: string): Promise<SearchResult[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const normalizedQuery = query.toLowerCase().trim();
    let results: SearchResult[] = [];
    
    // First, search through predefined database
    for (const [key, entries] of Object.entries(searchDatabase)) {
      if (normalizedQuery.includes(key) || key.includes(normalizedQuery)) {
        results.push(...entries);
      }
    }
    
    // Search live Bible APIs
    try {
      const [freeApiResults, supabaseApiResults] = await Promise.allSettled([
        BibleAPIService.searchAllFreeAPIs(query),
        this.searchWithSupabaseAPI(query)
      ]);

      // Add results from free APIs
      if (freeApiResults.status === 'fulfilled') {
        const apiResults = freeApiResults.value.map((verse, index) => ({
          id: `api-${index}-${Date.now()}`,
          title: verse.reference,
          type: 'verse' as const,
          content: verse.text,
          reference: verse.reference,
          sources: [verse.translation],
          url: this.getBibleStudyUrl(verse.reference)
        }));
        results.push(...apiResults);
      }

      // Add results from Supabase Edge Function (paid APIs)
      if (supabaseApiResults.status === 'fulfilled') {
        results.push(...supabaseApiResults.value);
      }
    } catch (error) {
      console.error('API search error:', error);
    }
    
    // If no exact matches, try partial matches
    if (results.length === 0) {
      const queryWords = normalizedQuery.split(' ');
      for (const [key, entries] of Object.entries(searchDatabase)) {
        if (queryWords.some(word => key.includes(word) || word.length > 2 && key.includes(word))) {
          results.push(...entries);
        }
      }
    }
    
    // Add some generic biblical search results for common terms
    if (results.length === 0) {
      results = await this.getFallbackResults(normalizedQuery);
    }
    
    // Remove duplicates and limit results
    const uniqueResults = results.filter((result, index, self) => 
      index === self.findIndex(r => r.id === result.id)
    );
    
    return uniqueResults.slice(0, 15);
  }

  static async searchWithSupabaseAPI(query: string): Promise<SearchResult[]> {
    try {
      const { data, error } = await supabase.functions.invoke('bible-search', {
        body: { query }
      });

      if (error) {
        console.error('Supabase function error:', error);
        return [];
      }

      return data.results?.map((result: any, index: number) => {
        // Handle Google search results differently
        if (result.source === 'Google Search') {
          return {
            id: `google-${index}-${Date.now()}`,
            title: result.reference,
            type: 'webpage' as const,
            content: result.text,
            reference: result.displayUrl || 'External Source',
            sources: [result.translation, result.source],
            url: result.url
          };
        }
        
        // Handle regular Bible API results
        return {
          id: `supabase-${index}-${Date.now()}`,
          title: result.reference,
          type: 'verse' as const,
          content: result.text,
          reference: result.reference,
          sources: [result.translation, result.source],
          url: result.url || this.getBibleStudyUrl(result.reference)
        };
      }) || [];
    } catch (error) {
      console.error('Supabase API search error:', error);
      return [];
    }
  }

  static getBibleStudyUrl(reference: string): string {
    const encodedRef = encodeURIComponent(reference);
    return `https://www.biblegateway.com/passage/?search=${encodedRef}&version=KJV`;
  }
  
  private static async getFallbackResults(query: string): Promise<SearchResult[]> {
    const fallbackResults: SearchResult[] = [];
    
    // Add generic biblical search suggestions
    if (query.includes('angel') || query.includes('heaven')) {
      fallbackResults.push({
        id: 'angel-search',
        title: 'Angels in Scripture',
        type: 'internal',
        content: 'Explore biblical references to angels, heavenly beings, and divine messengers throughout Scripture.',
        reference: 'Multiple References',
        sources: ['Hebrew Bible', 'Greek New Testament'],
        internalPath: '/science-theology'
      });
    }
    
    if (query.includes('god') || query.includes('lord')) {
      fallbackResults.push({
        id: 'divine-beings',
        title: 'Divine Beings and Titles',
        type: 'internal',
        content: 'Study the various names and titles used for divine beings throughout biblical and extra-biblical literature.',
        reference: 'Theological Study',
        sources: ['Multiple Sources'],
        internalPath: '/science-theology'
      });
    }
    
    // Add external resource suggestions
    fallbackResults.push({
      id: 'bible-gateway',
      title: `Search "${query}" on Bible Gateway`,
      type: 'webpage',
      content: 'Access comprehensive biblical concordance and multiple translations for detailed study.',
      reference: 'External Resource',
      sources: ['Multiple Translations'],
      url: `https://www.biblegateway.com/quicksearch/?quicksearch=${encodeURIComponent(query)}&qs_version=KJV`
    });
    
    fallbackResults.push({
      id: 'blue-letter',
      title: `Study "${query}" with Blue Letter Bible`,
      type: 'webpage',
      content: 'Advanced biblical study tools including Strong\'s concordance, lexicons, and commentaries.',
      reference: 'Study Resource',
      sources: ['Hebrew/Greek Lexicons'],
      url: `https://www.blueletterbible.org/search/search.cfm?Criteria=${encodeURIComponent(query)}&t=KJV#s=s_primary_0_1`
    });
    
    return fallbackResults;
  }
}