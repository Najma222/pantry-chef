import { RECIPES, Recipe } from "@/data/recipes";

export interface IngredientMatch {
  available: string[];
  missing: string[];
  matchPercentage: number;
  substitutions: { original: string; substitute: string }[];
}

export interface MealScore {
  ingredientMatch: IngredientMatch;
  recipe: Recipe;
  score: number;
  dietaryCompliance: boolean;
  nutritionalFit: number;
}

export interface DayPlan {
  day: number;
  meals: {
    breakfast?: MealScore;
    lunch?: MealScore;
    dinner?: MealScore;
  };
  dailyNutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface Preferences {
  dietary: string[];
  preferredIngredients?: string[];
  dislikedIngredients?: string[];
}

export interface NutritionalGoals {
  maxCalories: number | null;
  minProtein: number | null;
  maxCarbs: number | null;
}

// Substitution dictionary for common ingredient swaps with dietary tags
const SUBSTITUTIONS: Record<string, { substitute: string; dietaryFlags: string[] }[]> = {
  butter: [
    { substitute: "olive oil", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "coconut oil", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "margarine", dietaryFlags: ["dairy-free"] },
  ],
  milk: [
    { substitute: "almond milk", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "oat milk", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "soy milk", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "coconut milk", dietaryFlags: ["vegan", "dairy-free"] },
  ],
  eggs: [
    { substitute: "flax eggs", dietaryFlags: ["vegan"] },
    { substitute: "chia eggs", dietaryFlags: ["vegan"] },
    { substitute: "applesauce", dietaryFlags: ["vegan"] },
    { substitute: "banana", dietaryFlags: ["vegan"] },
  ],
  cheese: [
    { substitute: "nutritional yeast", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "cashew cheese", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "vegan cheese", dietaryFlags: ["vegan", "dairy-free"] },
  ],
  chicken: [
    { substitute: "tofu", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "tempeh", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "seitan", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "chickpeas", dietaryFlags: ["vegan", "vegetarian"] },
  ],
  "chicken breast": [
    { substitute: "tofu", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "tempeh", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "jackfruit", dietaryFlags: ["vegan", "vegetarian"] },
  ],
  beef: [
    { substitute: "beyond meat", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "impossible meat", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "lentils", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "mushrooms", dietaryFlags: ["vegan", "vegetarian"] },
  ],
  "ground beef": [
    { substitute: "lentils", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "black beans", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "textured vegetable protein", dietaryFlags: ["vegan", "vegetarian"] },
  ],
  bacon: [
    { substitute: "tempeh bacon", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "coconut bacon", dietaryFlags: ["vegan", "vegetarian"] },
    { substitute: "mushroom bacon", dietaryFlags: ["vegan", "vegetarian"] },
  ],
  bread: [
    { substitute: "lettuce wraps", dietaryFlags: ["gluten-free", "low-carb", "keto"] },
    { substitute: "corn tortillas", dietaryFlags: ["gluten-free"] },
    { substitute: "rice paper", dietaryFlags: ["gluten-free"] },
    { substitute: "gluten-free bread", dietaryFlags: ["gluten-free"] },
  ],
  pasta: [
    { substitute: "zucchini noodles", dietaryFlags: ["gluten-free", "low-carb", "keto"] },
    { substitute: "rice noodles", dietaryFlags: ["gluten-free"] },
    { substitute: "chickpea pasta", dietaryFlags: ["gluten-free"] },
    { substitute: "spaghetti squash", dietaryFlags: ["gluten-free", "low-carb", "keto"] },
  ],
  rice: [
    { substitute: "cauliflower rice", dietaryFlags: ["low-carb", "keto"] },
    { substitute: "quinoa", dietaryFlags: ["gluten-free"] },
    { substitute: "bulgur", dietaryFlags: [] },
  ],
  cream: [
    { substitute: "coconut cream", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "cashew cream", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "oat cream", dietaryFlags: ["vegan", "dairy-free"] },
  ],
  honey: [
    { substitute: "maple syrup", dietaryFlags: ["vegan"] },
    { substitute: "agave", dietaryFlags: ["vegan"] },
    { substitute: "date syrup", dietaryFlags: ["vegan"] },
  ],
  flour: [
    { substitute: "almond flour", dietaryFlags: ["gluten-free", "low-carb", "keto"] },
    { substitute: "coconut flour", dietaryFlags: ["gluten-free", "low-carb", "keto"] },
    { substitute: "oat flour", dietaryFlags: ["gluten-free"] },
  ],
  "soy sauce": [
    { substitute: "coconut aminos", dietaryFlags: ["gluten-free", "soy-free"] },
    { substitute: "tamari", dietaryFlags: ["gluten-free"] },
  ],
  "heavy cream": [
    { substitute: "coconut cream", dietaryFlags: ["vegan", "dairy-free"] },
    { substitute: "cashew cream", dietaryFlags: ["vegan", "dairy-free"] },
  ],
};

export class MealPlannerAgent {
  private inventory: string[];
  private preferences: Preferences;
  private nutritionalGoals: NutritionalGoals;
  private mealHistory: string[];

  constructor(
    inventory: string[],
    preferences: Preferences,
    nutritionalGoals: NutritionalGoals,
    mealHistory: string[] = []
  ) {
    this.inventory = inventory.map(i => i.toLowerCase().trim());
    this.preferences = preferences;
    this.nutritionalGoals = nutritionalGoals;
    this.mealHistory = mealHistory;
  }

  private normalizeIngredient(ingredient: string): string {
    return ingredient
      .toLowerCase()
      .replace(/s$/, "") // Remove plural
      .replace(/\d+/g, "") // Remove numbers
      .replace(/[^a-z\s]/g, "") // Remove special chars
      .trim();
  }

  private matchIngredients(recipe: Recipe): IngredientMatch {
    const recipeIngredients = recipe.ingredients.map(i =>
      this.normalizeIngredient(i.name)
    );
    const normalizedInventory = this.inventory.map(i =>
      this.normalizeIngredient(i)
    );

    const available: string[] = [];
    const missing: string[] = [];
    const substitutions: { original: string; substitute: string }[] = [];

    recipeIngredients.forEach(recipeIng => {
      // Check if user dislikes this ingredient
      const isDisliked = this.preferences.dislikedIngredients?.some(
        disliked => this.normalizeIngredient(disliked).includes(recipeIng) || recipeIng.includes(this.normalizeIngredient(disliked))
      );

      const hasIngredient = normalizedInventory.some(invIng =>
        invIng.includes(recipeIng) || recipeIng.includes(invIng)
      );

      if (hasIngredient && !isDisliked) {
        available.push(recipeIng);
      } else {
        // Check for substitutions - prioritize dietary-compliant ones
        const possibleSubs = SUBSTITUTIONS[recipeIng] || [];
        
        // Filter substitutions based on dietary preferences
        const dietarySubs = possibleSubs.filter(sub => {
          // If user has dietary preferences, prefer substitutes that match them
          if (this.preferences.dietary.length > 0) {
            return this.preferences.dietary.some(pref =>
              sub.dietaryFlags.some(flag => 
                flag.toLowerCase().includes(pref.toLowerCase()) ||
                pref.toLowerCase().includes(flag.toLowerCase())
              )
            );
          }
          return true;
        });

        // Try dietary-compatible subs first, then all subs
        const subsToTry = dietarySubs.length > 0 ? dietarySubs : possibleSubs;
        
        const foundSub = subsToTry.find(sub =>
          normalizedInventory.some(invIng =>
            invIng.includes(this.normalizeIngredient(sub.substitute))
          )
        );

        if (foundSub) {
          available.push(recipeIng);
          substitutions.push({
            original: recipeIng,
            substitute: foundSub.substitute,
          });
        } else if (isDisliked && possibleSubs.length > 0) {
          // If ingredient is disliked, suggest a substitution even if not in inventory
          const suggestedSub = dietarySubs[0] || possibleSubs[0];
          substitutions.push({
            original: recipeIng,
            substitute: `${suggestedSub.substitute} (suggested)`,
          });
          missing.push(recipeIng);
        } else {
          missing.push(recipeIng);
        }
      }
    });

    const matchPercentage =
      (available.length / recipeIngredients.length) * 100;

    return {
      available,
      missing,
      matchPercentage,
      substitutions,
    };
  }

  private checkDietaryCompliance(recipe: Recipe): boolean {
    if (this.preferences.dietary.length === 0) return true;

    return this.preferences.dietary.every(pref => {
      const prefLower = pref.toLowerCase();
      return recipe.dietaryFlags.some(flag =>
        flag.toLowerCase().includes(prefLower)
      );
    });
  }

  private calculateNutritionalFit(recipe: Recipe): number {
    let score = 100;

    if (
      this.nutritionalGoals.maxCalories &&
      recipe.calories > this.nutritionalGoals.maxCalories
    ) {
      const diff = recipe.calories - this.nutritionalGoals.maxCalories;
      score -= (diff / this.nutritionalGoals.maxCalories) * 50;
    }

    if (
      this.nutritionalGoals.minProtein &&
      recipe.protein < this.nutritionalGoals.minProtein
    ) {
      const diff = this.nutritionalGoals.minProtein - recipe.protein;
      score -= (diff / this.nutritionalGoals.minProtein) * 30;
    }

    if (
      this.nutritionalGoals.maxCarbs &&
      recipe.carbs > this.nutritionalGoals.maxCarbs
    ) {
      const diff = recipe.carbs - this.nutritionalGoals.maxCarbs;
      score -= (diff / this.nutritionalGoals.maxCarbs) * 30;
    }

    return Math.max(0, score);
  }

  private scoreRecipe(recipe: Recipe, mealType: string): MealScore {
    const ingredientMatch = this.matchIngredients(recipe);
    const dietaryCompliance = this.checkDietaryCompliance(recipe);
    const nutritionalFit = this.calculateNutritionalFit(recipe);

    // Check if recipe tags match meal type
    const mealTypeMatch = recipe.tags.includes(mealType) ? 1.2 : 1.0;

    // Penalize recently used recipes
    const historyPenalty = this.mealHistory.includes(recipe.id) ? 0.5 : 1.0;

    // Calculate overall score
    let score =
      ingredientMatch.matchPercentage * 0.5 + // 50% weight on ingredient match
      (dietaryCompliance ? 25 : 0) + // 25 points for dietary compliance
      nutritionalFit * 0.25; // 25% weight on nutritional fit

    score *= mealTypeMatch;
    score *= historyPenalty;

    return {
      ingredientMatch,
      recipe,
      score: Math.min(100, score),
      dietaryCompliance,
      nutritionalFit,
    };
  }

  private selectMealForType(
    mealType: string,
    usedRecipes: Set<string>
  ): MealScore | null {
    const scoredRecipes = RECIPES.map(recipe =>
      this.scoreRecipe(recipe, mealType)
    )
      .filter(scored => !usedRecipes.has(scored.recipe.id))
      .filter(scored => scored.dietaryCompliance || this.preferences.dietary.length === 0)
      .sort((a, b) => b.score - a.score);

    return scoredRecipes.length > 0 ? scoredRecipes[0] : null;
  }

  public generateMealPlan(days: number): DayPlan[] {
    const plan: DayPlan[] = [];
    const usedRecipes = new Set<string>();

    for (let day = 1; day <= days; day++) {
      const breakfast = this.selectMealForType("breakfast", usedRecipes);
      if (breakfast) usedRecipes.add(breakfast.recipe.id);

      const lunch = this.selectMealForType("lunch", usedRecipes);
      if (lunch) usedRecipes.add(lunch.recipe.id);

      const dinner = this.selectMealForType("dinner", usedRecipes);
      if (dinner) usedRecipes.add(dinner.recipe.id);

      const dailyNutrition = {
        calories:
          (breakfast?.recipe.calories || 0) +
          (lunch?.recipe.calories || 0) +
          (dinner?.recipe.calories || 0),
        protein:
          (breakfast?.recipe.protein || 0) +
          (lunch?.recipe.protein || 0) +
          (dinner?.recipe.protein || 0),
        carbs:
          (breakfast?.recipe.carbs || 0) +
          (lunch?.recipe.carbs || 0) +
          (dinner?.recipe.carbs || 0),
        fat:
          (breakfast?.recipe.fat || 0) +
          (lunch?.recipe.fat || 0) +
          (dinner?.recipe.fat || 0),
      };

      plan.push({
        day,
        meals: {
          breakfast: breakfast || undefined,
          lunch: lunch || undefined,
          dinner: dinner || undefined,
        },
        dailyNutrition,
      });
    }

    return plan;
  }
}
