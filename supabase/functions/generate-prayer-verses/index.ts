import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    
    if (!openAIApiKey) {
      console.error('OpenAI API key not found');
      return new Response(JSON.stringify({ error: 'API key not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { category, excludeVerses = [] } = await req.json();
    console.log('Generating verses for category:', category);

    const categoryDescriptions = {
      'adoration': 'declaring who God is, His attributes and glory',
      'thanksgiving': 'expressing gratitude for God\'s works and blessings',
      'confession': 'confessing sin and seeking mercy',
      'petition': 'asking God for personal needs',
      'intercession': 'praying for others',
      'lament': 'expressing sorrow and pleading to God',
      'imprecatory': 'appealing for God\'s justice',
      'guidance': 'seeking God\'s direction and wisdom',
      'deliverance': 'seeking protection and rescue',
      'healing': 'requesting restoration and healing',
      'dedication': 'dedicating life and service to God',
      'vow': 'making promises before God',
      'blessing': 'asking God\'s favor over others',
      'doxology': 'giving pure praise and glory to God',
      'worship-song': 'sung worship and praise',
      'watching': 'waiting quietly before God',
      'spiritual-warfare': 'standing firm against spiritual opposition',
      'fasting': 'combining fasting with prayer',
      'corporate': 'shared communal prayer',
      'household': 'family and home prayer'
    };

    const prompt = `Generate 3 Bible verses about ${categoryDescriptions[category] || category} prayer.

Return ONLY valid JSON in this exact format:
{
  "verses": [
    {
      "reference": "Book Chapter:Verse",
      "text": "Complete verse text",
      "explanation": "How this relates to ${category} prayer"
    }
  ]
}

Use real Bible verses with accurate references and text.`;

    console.log('Making OpenAI API call...');
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: 'You are a biblical scholar. Always respond with valid JSON only.' 
          },
          { 
            role: 'user', 
            content: prompt 
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenAI API error:', response.status, errorText);
      throw new Error(`OpenAI API failed: ${response.status}`);
    }

    const data = await response.json();
    console.log('OpenAI response received');

    if (!data.choices?.[0]?.message?.content) {
      console.error('Invalid OpenAI response structure');
      throw new Error('Invalid API response');
    }

    let content = data.choices[0].message.content.trim();
    
    // Clean JSON markers
    content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    
    let verses;
    try {
      const parsed = JSON.parse(content);
      verses = parsed.verses || [];
    } catch (parseError) {
      console.error('JSON parse failed:', parseError);
      // Fallback verses
      verses = [
        {
          reference: "Psalm 145:3",
          text: "Great is the Lord and most worthy of praise; his greatness no one can fathom.",
          explanation: `This verse relates to ${category} prayer by expressing reverence and worship.`
        },
        {
          reference: "Philippians 4:6",
          text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
          explanation: `This verse guides us in ${category} prayer by teaching us the proper attitude and approach.`
        }
      ];
    }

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