import { supabase } from "@/integrations/supabase/client";

export interface PrayerVerse {
  reference: string;
  text: string;
  explanation: string;
}

export interface PrayerVerseResponse {
  verses: PrayerVerse[];
}

export class PrayerVerseService {
  static async generateVerses(category: string, excludeVerses: string[] = []): Promise<PrayerVerse[]> {
    try {
      console.log(`Requesting verses for category: ${category}`, { 
        excludeVerses: excludeVerses.length,
        excludedRefs: excludeVerses 
      });
      
      const { data, error } = await supabase.functions.invoke('generate-prayer-verses', {
        body: { 
          category: category.toLowerCase().replace(/[^a-z]/g, '-'),
          excludeVerses // Pass excluded verses to prevent repetition
        }
      });

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase function error:', error);
        throw new Error(`Failed to generate verses: ${error.message || JSON.stringify(error)}`);
      }

      if (!data) {
        console.warn('No data returned from function');
        throw new Error('No data returned from the service');
      }

      if (!data.verses || !Array.isArray(data.verses) || data.verses.length === 0) {
        console.warn('No verses in response:', data);
        throw new Error('No verses returned from the service');
      }

      console.log(`Successfully loaded ${data.verses.length} verses:`, 
        data.verses.map((v: PrayerVerse) => v.reference));
      
      return data.verses;
    } catch (error) {
      console.error('Prayer verse generation error:', error);
      throw error; // Re-throw to let the calling component handle it
    }
  }
}