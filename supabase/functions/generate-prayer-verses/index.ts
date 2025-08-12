import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

console.log('Environment check - OpenAI key exists:', !!openAIApiKey);

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Received request:', { category: req.method });
    
    if (!openAIApiKey) {
      console.error('OpenAI API key not found in environment');
      return new Response(JSON.stringify({ error: 'OpenAI API key not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { category, excludeVerses = [] } = await req.json();
    console.log('Request data:', { category, excludeVersesCount: excludeVerses.length });

    const categoryPrompts = {
      'adoration': 'verses that declare who God is, His attributes, majesty, and glory',
      'thanksgiving': 'verses expressing gratitude for God\'s works, blessings, and goodness',
      'confession': 'verses about confessing sin, seeking mercy, and repentance',
      'petition': 'verses about asking God for personal needs and requests',
      'intercession': 'verses about praying for others and interceding on their behalf',
      'lament': 'verses expressing honest sorrow, grief, and pleading to God',
      'imprecatory': 'verses appealing for God\'s justice against evil and wrongdoing',
      'guidance': 'verses asking for God\'s direction, wisdom, and guidance in decisions',
      'deliverance': 'verses seeking rescue, protection, and deliverance from danger or evil',
      'healing': 'verses requesting physical, emotional, or spiritual healing and restoration',
      'dedication': 'verses about dedicating one\'s life, service, or commitment to God',
      'vow': 'verses about making solemn promises or vows before God',
      'blessing': 'verses asking God\'s favor, blessing, and benediction over people',
      'doxology': 'verses of pure praise giving glory to God',
      'worship-song': 'verses meant for sung worship and musical praise',
      'watching': 'verses about waiting quietly before God, listening, and being still',
      'spiritual-warfare': 'verses about standing firm in prayer against spiritual opposition',
      'fasting': 'verses combining fasting with prayer for intensified dependence on God',
      'corporate': 'verses for shared, communal, or liturgical prayer',
      'household': 'verses for family and household prayer'
    };

    const excludeList = excludeVerses.length > 0 ? 
      `\n\nDo not include these verses that have already been shown: ${excludeVerses.join(', ')}` : '';

    const prompt = `Find 3 specific Bible verses related to ${categoryPrompts[category] || category} prayer. ${excludeList}

Return the response in this exact JSON format:
{
  "verses": [
    {
      "reference": "Book Chapter:Verse",
      "text": "The complete verse text",
      "explanation": "Brief explanation of how this verse relates to ${category} prayer"
    }
  ]
}

Requirements:
- Use actual Bible verses with exact references
- Include the complete verse text
- Provide diverse verses from different books when possible
- Each verse should clearly relate to ${category} prayer
- Do not repeat any verses from the exclude list`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a Bible scholar expert in prayer and Scripture. Always return valid JSON responses.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status, response.statusText);
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('OpenAI response:', JSON.stringify(data, null, 2));

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Unexpected OpenAI response structure:', data);
      throw new Error('Invalid response from OpenAI API');
    }

    let generatedContent = data.choices[0].message.content;

    // Clean up the response to ensure it's valid JSON
    generatedContent = generatedContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    try {
      const parsedContent = JSON.parse(generatedContent);
      return new Response(JSON.stringify(parsedContent), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (parseError) {
      console.error('JSON parse error:', parseError, 'Content:', generatedContent);
      
      // Fallback response
      return new Response(JSON.stringify({
        verses: [
          {
            reference: "Psalm 145:3",
            text: "Great is the Lord and most worthy of praise; his greatness no one can fathom.",
            explanation: "This verse expresses the foundational attitude of recognizing God's infinite greatness."
          }
        ]
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

  } catch (error) {
    console.error('Error in generate-prayer-verses function:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});