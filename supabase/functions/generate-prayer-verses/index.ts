import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Bible verses organized by prayer categories
const versesByCategory = {
  'adoration': [
    'Psalm 145:3', 'Psalm 96:4', 'Psalm 29:2', 'Psalm 150:6', 'Revelation 4:11',
    'Psalm 8:1', 'Psalm 19:1', 'Psalm 103:1', 'Psalm 139:14', 'Isaiah 6:3',
    'Psalm 34:1', 'Psalm 100:4', 'Psalm 95:1', 'Psalm 147:1', 'Psalm 113:3'
  ],
  'thanksgiving': [
    '1 Thessalonians 5:18', 'Psalm 136:1', 'Ephesians 5:20', 'Psalm 100:4', 'Psalm 107:1',
    'Colossians 3:17', 'Psalm 118:1', 'Psalm 106:1', 'Psalm 92:1', '1 Chronicles 16:34',
    'Psalm 95:2', 'Psalm 50:14', 'Daniel 2:23', '2 Corinthians 9:15', 'James 1:17'
  ],
  'confession': [
    '1 John 1:9', 'Psalm 51:10', 'Psalm 32:5', 'James 5:16', 'Proverbs 28:13',
    'Psalm 51:17', 'Psalm 38:18', '2 Chronicles 7:14', 'Nehemiah 1:6', 'Daniel 9:4',
    'Psalm 25:11', 'Psalm 103:12', 'Isaiah 1:18', 'Psalm 130:4', 'Micah 7:19'
  ],
  'petition': [
    'Philippians 4:6', 'Matthew 7:7', '1 John 5:14', 'Matthew 21:22', 'James 1:5',
    'Psalm 37:4', 'John 14:13', 'John 16:24', 'Mark 11:24', 'Psalm 20:4',
    'Psalm 145:19', 'Matthew 6:11', 'Luke 11:9', 'Jeremiah 33:3', '1 Peter 5:7'
  ],
  'intercession': [
    '1 Timothy 2:1', 'James 5:16', 'Ephesians 6:18', 'Colossians 4:3', 'Romans 8:26',
    '1 Samuel 12:23', 'Job 42:10', 'Ezekiel 22:30', 'Romans 10:1', 'Colossians 1:9',
    'Ephesians 1:16', 'Romans 15:30', '2 Thessalonians 3:1', 'Hebrews 13:18', '1 John 5:16'
  ],
  'lament': [
    'Psalm 13:1', 'Psalm 42:5', 'Psalm 22:1', 'Lamentations 3:19', 'Psalm 6:6',
    'Psalm 55:4', 'Psalm 77:2', 'Job 3:26', 'Psalm 88:1', 'Jeremiah 20:7',
    'Psalm 38:6', 'Psalm 31:9', 'Psalm 102:3', 'Habakkuk 1:2', 'Psalm 137:1'
  ],
  'imprecatory': [
    'Psalm 35:1', 'Psalm 109:6', 'Psalm 137:8', 'Psalm 58:6', 'Psalm 69:22',
    'Psalm 83:9', 'Psalm 94:1', 'Jeremiah 11:20', 'Psalm 139:19', 'Nehemiah 4:4',
    'Psalm 140:8', 'Psalm 59:5', 'Psalm 79:6', '2 Timothy 4:14', 'Revelation 6:10'
  ],
  'guidance': [
    'Proverbs 3:5', 'James 1:5', 'Psalm 25:9', 'Proverbs 16:9', 'Isaiah 30:21',
    'Psalm 32:8', 'Proverbs 27:5', 'Psalm 119:105', 'Jeremiah 29:11', 'Romans 8:14',
    'John 16:13', 'Psalm 23:3', 'Proverbs 2:6', 'Isaiah 48:17', 'Psalm 143:10'
  ],
  'deliverance': [
    'Psalm 34:17', 'Psalm 50:15', '2 Timothy 4:18', 'Psalm 91:15', 'Psalm 107:6',
    'Daniel 3:17', 'Psalm 18:2', 'Isaiah 43:2', 'Psalm 40:2', '2 Corinthians 1:10',
    'Psalm 116:8', 'Psalm 86:7', 'Jeremiah 1:8', 'Acts 12:5', 'Romans 8:38'
  ],
  'healing': [
    'James 5:15', '1 Peter 2:24', 'Jeremiah 17:14', 'Psalm 103:3', 'Isaiah 53:5',
    'Exodus 15:26', 'Malachi 4:2', 'Matthew 8:17', '3 John 1:2', 'Psalm 147:3',
    'Luke 4:18', 'Acts 10:38', 'Matthew 4:23', 'Mark 16:18', 'Isaiah 58:8'
  ],
  'dedication': [
    'Romans 12:1', '1 Chronicles 29:5', 'Romans 6:13', '2 Corinthians 8:5', 'Isaiah 6:8',
    'Psalm 119:38', '1 Samuel 1:11', 'Luke 1:38', 'Romans 14:8', 'Galatians 2:20',
    '1 Corinthians 6:20', 'Romans 6:19', 'Colossians 3:17', 'Ephesians 5:10', '1 Peter 4:2'
  ],
  'vow': [
    'Numbers 30:2', 'Deuteronomy 23:21', 'Psalm 116:14', 'Ecclesiastes 5:4', 'Psalm 50:14',
    'Genesis 28:20', 'Judges 11:30', '1 Samuel 1:11', 'Psalm 132:2', 'Jonah 2:9',
    'Acts 18:18', 'Psalm 66:13', 'Psalm 76:11', 'Psalm 116:18', 'Isaiah 19:21'
  ],
  'blessing': [
    'Numbers 6:24', 'Psalm 67:1', 'Genesis 12:2', 'Deuteronomy 28:6', 'Ruth 2:4',
    'Psalm 128:5', 'Genesis 49:25', 'Ephesians 1:3', 'Psalm 115:15', 'Psalm 134:3',
    '2 Corinthians 13:14', 'Hebrews 13:20', 'Romans 15:13', 'Philippians 4:19', '1 Peter 5:10'
  ],
  'doxology': [
    'Romans 11:36', '1 Timothy 1:17', 'Jude 1:25', 'Ephesians 3:21', 'Romans 16:27',
    '1 Timothy 6:16', 'Revelation 5:13', 'Psalm 72:19', 'Galatians 1:5', '2 Timothy 4:18',
    'Hebrews 13:21', '1 Peter 4:11', '1 Chronicles 29:11', 'Revelation 7:12', 'Matthew 6:13'
  ],
  'worship-song': [
    'Psalm 95:1', 'Ephesians 5:19', 'Colossians 3:16', 'Psalm 149:1', 'Psalm 98:1',
    'Psalm 96:1', 'Isaiah 12:5', 'Psalm 30:4', '1 Chronicles 16:23', 'Psalm 47:6',
    'Psalm 81:1', 'Psalm 92:1', 'Psalm 104:33', 'Revelation 15:3', 'James 5:13'
  ],
  'watching': [
    'Psalm 46:10', '1 Kings 19:12', 'Habakkuk 2:1', 'Psalm 62:1', 'Isaiah 30:15',
    'Lamentations 3:26', 'Psalm 27:14', 'Isaiah 40:31', 'Psalm 37:7', 'Psalm 130:5',
    'Micah 7:7', 'Psalm 123:2', 'Isaiah 64:4', 'Mark 13:37', 'Luke 12:37'
  ],
  'spiritual-warfare': [
    'Ephesians 6:11', '2 Corinthians 10:4', '1 Peter 5:8', 'James 4:7', 'Ephesians 6:18',
    '1 John 4:4', 'Romans 16:20', 'Matthew 16:18', 'Luke 10:19', '2 Timothy 2:3',
    'Revelation 12:11', '1 Timothy 6:12', 'Daniel 10:12', 'Matthew 26:41', 'Colossians 4:2'
  ],
  'fasting': [
    'Matthew 6:16', 'Joel 2:12', 'Isaiah 58:6', 'Matthew 17:21', '1 Corinthians 7:5',
    'Daniel 10:3', 'Nehemiah 1:4', 'Esther 4:16', 'Acts 14:23', 'Luke 2:37',
    'Matthew 4:2', 'Acts 13:3', '2 Chronicles 20:3', 'Ezra 8:21', 'Judges 20:26'
  ],
  'corporate': [
    'Matthew 18:20', 'Acts 2:42', '1 Corinthians 14:26', 'Hebrews 10:25', 'Acts 4:24',
    'Acts 12:12', '2 Chronicles 20:13', 'Nehemiah 8:1', '1 Timothy 2:8', 'Acts 1:14',
    'Acts 6:4', '1 Corinthians 11:18', 'Colossians 3:16', 'Acts 20:36', 'Matthew 6:9'
  ],
  'household': [
    'Joshua 24:15', 'Deuteronomy 6:7', 'Psalm 127:1', 'Proverbs 22:6', 'Ephesians 6:4',
    'Acts 16:31', '1 Timothy 5:8', 'Genesis 18:19', 'Malachi 4:6', 'Colossians 3:20',
    '1 Corinthians 1:16', 'Acts 10:2', 'Acts 18:8', '2 Timothy 1:5', 'Titus 2:5'
  ]
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { category, excludeVerses = [] } = await req.json();
    console.log('Generating verses for category:', category, 'excluding:', excludeVerses.length, 'verses');

    const categoryVerseRefs = versesByCategory[category] || versesByCategory['petition']; // Default to petition if category not found
    
    // Filter out excluded verses
    const availableRefs = categoryVerseRefs.filter(ref => !excludeVerses.includes(ref));
    
    // If we've used all verses for this category, start over
    const refsToUse = availableRefs.length > 0 ? availableRefs : categoryVerseRefs;
    
    // Randomly select 1 verse
    const selectedRefs: string[] = [];
    const shuffled = [...refsToUse].sort(() => Math.random() - 0.5);
    // Only take 1 verse at a time
    selectedRefs.push(shuffled[0]);

    console.log('Selected verse references:', selectedRefs);

    // Fetch verse content from Bible API
    const verses = await Promise.all(
      selectedRefs.map(async (ref) => {
        try {
          const response = await fetch(`https://bible-api.com/${ref}`);
          if (!response.ok) {
            throw new Error(`Failed to fetch ${ref}`);
          }
          const data = await response.json();
          
          return {
            reference: data.reference || ref,
            text: data.text?.trim().replace(/\n/g, ' ') || 'Verse text unavailable',
            explanation: generateExplanation(category, ref, data.text)
          };
        } catch (error) {
          console.error(`Error fetching ${ref}:`, error);
          return {
            reference: ref,
            text: 'Unable to load verse text at this time.',
            explanation: `This verse relates to ${category} prayer.`
          };
        }
      })
    );

    console.log('Successfully generated', verses.length, 'verses');

    return new Response(JSON.stringify({ verses }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Function error:', error.message);
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to generate verses',
        details: error.message 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function generateExplanation(category: string, reference: string, text: string): string {
  const categoryExplanations = {
    'adoration': 'This verse helps us in adoration by declaring God\'s greatness and worthiness of praise.',
    'thanksgiving': 'This verse guides our thanksgiving by reminding us of God\'s goodness and faithfulness.',
    'confession': 'This verse supports confession by showing God\'s mercy and forgiveness for those who repent.',
    'petition': 'This verse encourages petition by teaching us how to bring our requests to God.',
    'intercession': 'This verse guides intercession by showing us how to pray effectively for others.',
    'lament': 'This verse validates lament by showing that honest grief and questions are acceptable to God.',
    'imprecatory': 'This verse demonstrates imprecatory prayer by calling for God\'s justice against evil.',
    'guidance': 'This verse supports seeking guidance by promising God\'s direction for those who ask.',
    'deliverance': 'This verse encourages prayers for deliverance by showing God\'s power to rescue.',
    'healing': 'This verse supports prayers for healing by affirming God\'s desire to restore and heal.',
    'dedication': 'This verse inspires dedication by showing how to offer our lives in service to God.',
    'vow': 'This verse teaches about vows by showing the importance of keeping promises made to God.',
    'blessing': 'This verse guides blessing by showing how God desires to favor His people.',
    'doxology': 'This verse exemplifies doxology by giving glory and honor to God alone.',
    'worship-song': 'This verse encourages worship in song by calling us to praise God with music.',
    'watching': 'This verse teaches watching by showing the value of waiting quietly before God.',
    'spiritual-warfare': 'This verse supports spiritual warfare by revealing our authority and weapons in Christ.',
    'fasting': 'This verse guides fasting by showing how abstaining from food can deepen our prayer life.',
    'corporate': 'This verse supports corporate prayer by emphasizing the power of praying together.',
    'household': 'This verse guides household prayer by showing the importance of family worship.'
  };

  return categoryExplanations[category] || `This verse relates to ${category} prayer by providing biblical guidance for this type of spiritual communication with God.`;
}