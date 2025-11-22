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

    // Fetch user's meal history
    const { data: mealHistory } = await supabase
      .from('meal_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);

    // Fetch user's ratings
    const { data: ratings } = await supabase
      .from('recipe_ratings')
      .select('*')
      .eq('user_id', user.id);

    // Fetch current preferences
    const { data: currentPrefs } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .single();

    // Prepare data for AI analysis
    const analysisData = {
      mealHistory: mealHistory || [],
      ratings: ratings || [],
      currentPreferences: currentPrefs,
    };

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
            content: `You are a meal preference learning assistant. Analyze user's meal history and ratings to identify patterns and preferences. Return insights in JSON format with these fields:
- preferred_ingredients: array of ingredients they seem to like
- disliked_ingredients: array of ingredients they avoid
- preferred_cuisines: array of cuisine types they enjoy
- dietary_patterns: insights about their eating patterns
- recommendations: suggestions for future meal planning

Keep arrays to top 10 items each.`
          },
          {
            role: 'user',
            content: `Analyze this user's meal data and provide preference insights:\n${JSON.stringify(analysisData, null, 2)}`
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
                  items: { type: 'string' }
                },
                disliked_ingredients: {
                  type: 'array',
                  items: { type: 'string' }
                },
                preferred_cuisines: {
                  type: 'array',
                  items: { type: 'string' }
                },
                dietary_patterns: { type: 'string' },
                recommendations: { type: 'string' }
              },
              required: ['preferred_ingredients', 'disliked_ingredients', 'preferred_cuisines']
            }
          }
        }],
        tool_choice: { type: 'function', function: { name: 'update_preferences' } }
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI API Error:', errorText);
      return new Response(JSON.stringify({ error: 'AI analysis failed' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const aiData = await aiResponse.json();
    const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
    
    if (!toolCall) {
      return new Response(JSON.stringify({ error: 'No AI insights generated' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const insights = JSON.parse(toolCall.function.arguments);

    // Update user preferences in database
    const { error: updateError } = await supabase
      .from('user_preferences')
      .update({
        preferred_ingredients: insights.preferred_ingredients,
        disliked_ingredients: insights.disliked_ingredients,
        preferred_cuisines: insights.preferred_cuisines,
        ai_insights: {
          dietary_patterns: insights.dietary_patterns,
          recommendations: insights.recommendations,
          last_updated: new Date().toISOString()
        }
      })
      .eq('user_id', user.id);

    if (updateError) {
      console.error('Error updating preferences:', updateError);
      return new Response(JSON.stringify({ error: 'Failed to update preferences' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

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