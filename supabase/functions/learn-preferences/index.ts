import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const lovableApiKey = Deno.env.get('LOVABLE_API_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);
    
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log(`Learning preferences for user: ${user.id}`);

    // Fetch user's meal history
    const { data: mealHistory, error: mealError } = await supabase
      .from('meal_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);

    if (mealError) {
      console.error('Error fetching meal history:', mealError);
    }

    // Fetch user's ratings
    const { data: ratings, error: ratingsError } = await supabase
      .from('recipe_ratings')
      .select('*')
      .eq('user_id', user.id);

    if (ratingsError) {
      console.error('Error fetching ratings:', ratingsError);
    }

    // Fetch current preferences
    const { data: currentPrefs, error: prefsError } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (prefsError) {
      console.error('Error fetching preferences:', prefsError);
    }

    // Prepare data for AI analysis
    const analysisData = {
      mealHistory: mealHistory || [],
      ratings: ratings || [],
      currentPreferences: currentPrefs,
    };

    console.log(`Analyzing ${mealHistory?.length || 0} meals and ${ratings?.length || 0} ratings`);

    // Call AI to analyze preferences
    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${lovableApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are a meal preference learning assistant. Analyze user's meal history and ratings to identify patterns and preferences.

Your goal is to learn from:
1. Recipes they've planned (meal_history)
2. Ratings they've given (recipe_ratings) - higher ratings mean they liked it
3. Notes they've left on ratings
4. Current dietary restrictions they've set

Based on this data, identify:
- Ingredients they seem to prefer (from highly-rated recipes)
- Ingredients they seem to avoid (from low-rated recipes or no appearances)
- Cuisines they enjoy
- Dietary patterns and eating habits
- Personalized recommendations

If there's limited data, provide general healthy eating suggestions while noting that more ratings will improve recommendations.

Return insights using the update_preferences function.`
          },
          {
            role: 'user',
            content: `Analyze this user's meal data and provide preference insights:\n\n${JSON.stringify(analysisData, null, 2)}`
          }
        ],
        tools: [{
          type: 'function',
          function: {
            name: 'update_preferences',
            description: 'Update user preferences based on learned patterns',
            parameters: {
              type: 'object',
              properties: {
                preferred_ingredients: {
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Ingredients the user likes based on their meal history and high ratings'
                },
                disliked_ingredients: {
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Ingredients the user avoids or dislikes based on low ratings or explicit notes'
                },
                preferred_cuisines: {
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Cuisine types the user enjoys'
                },
                dietary_patterns: { 
                  type: 'string',
                  description: 'Description of observed dietary patterns and habits'
                },
                recommendations: { 
                  type: 'string',
                  description: 'Personalized meal planning recommendations'
                }
              },
              required: ['preferred_ingredients', 'disliked_ingredients', 'preferred_cuisines', 'dietary_patterns', 'recommendations'],
              additionalProperties: false
            }
          }
        }],
        tool_choice: { type: 'function', function: { name: 'update_preferences' } }
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI API Error:', aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (aiResponse.status === 402) {
        return new Response(JSON.stringify({ error: 'Usage limit reached. Please add credits.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      return new Response(JSON.stringify({ error: 'AI analysis failed. Please try again.' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const aiData = await aiResponse.json();
    console.log('AI Response received:', JSON.stringify(aiData).substring(0, 500));
    
    const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
    
    if (!toolCall) {
      console.error('No tool call in AI response');
      return new Response(JSON.stringify({ error: 'No AI insights generated' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let insights;
    try {
      insights = JSON.parse(toolCall.function.arguments);
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      return new Response(JSON.stringify({ error: 'Invalid AI response format' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Parsed insights:', JSON.stringify(insights));

    // Update user preferences in database
    const { error: updateError } = await supabase
      .from('user_preferences')
      .update({
        preferred_ingredients: insights.preferred_ingredients || [],
        disliked_ingredients: insights.disliked_ingredients || [],
        preferred_cuisines: insights.preferred_cuisines || [],
        ai_insights: {
          dietary_patterns: insights.dietary_patterns || '',
          recommendations: insights.recommendations || '',
          last_updated: new Date().toISOString()
        }
      })
      .eq('user_id', user.id);

    if (updateError) {
      console.error('Error updating preferences:', updateError);
      return new Response(JSON.stringify({ error: 'Failed to save preferences' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('Preferences updated successfully');

    return new Response(JSON.stringify({ 
      success: true,
      insights 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in learn-preferences function:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});