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
      const { data, error } = await supabase.functions.invoke('generate-prayer-verses', {
        body: { 
          category: category.toLowerCase().replace(/[^a-z]/g, '-'),
          excludeVerses 
        }
      });

      if (error) {
        console.error('Supabase function error:', error);
        return [];
      }

      return data?.verses || [];
    } catch (error) {
      console.error('Prayer verse generation error:', error);
      return [];
    }
  }
}