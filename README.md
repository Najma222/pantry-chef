# Pantry Chef

Tell it what's in your kitchen and it suggests meals you can cook right now.

Pantry Chef matches your ingredients against a built-in library of 50 recipes and ranks
them by how much of each recipe you already have (a "% match"), with prep and cook
time, servings, calories and macros, and dietary flags (vegetarian, gluten-free, ...).
Rate the meals you cook and it learns your taste: an AI step analyses your meal
history and ratings and tunes future suggestions.

## Features
- Ingredient-based meal suggestions with a % match and missing-ingredient hints
- Nutrition per recipe (calories, protein, carbs, fat) and dietary filters
- Your pantry inventory saved to your account
- Meal history and ratings; AI preference learning (Supabase Edge Function)
- Sign-in with Supabase Auth

## Tech
React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Supabase (Postgres, Auth, Edge Functions)

## Run locally
    npm install
    cp .env.example .env    # fill in your Supabase URL and publishable key
    npm run dev
