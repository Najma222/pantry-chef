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
}

export interface NutritionalGoals {
  maxCalories: number | null;
  minProtein: number | null;
  maxCarbs: number | null;
}

// Substitution dictionary for common ingredient swaps
const SUBSTITUTIONS: Record<string, string[]> = {
  butter: ["olive oil", "coconut oil", "margarine"],
  milk: ["almond milk", "oat milk", "soy milk"],
  eggs: ["flax eggs", "chia eggs", "applesauce"],
  cheese: ["nutritional yeast", "cashew cheese", "vegan cheese"],
  chicken: ["tofu", "tempeh", "seitan"],
  beef: ["beyond meat", "impossible meat", "lentils"],
  bread: ["lettuce wraps", "corn tortillas", "rice paper"],
  pasta: ["zucchini noodles", "rice noodles", "chickpea pasta"],
  rice: ["cauliflower rice", "quinoa", "bulgur"],
  cream: ["coconut cream", "cashew cream", "oat cream"],
  honey: ["maple syrup", "agave", "date syrup"],
  flour: ["almond flour", "coconut flour", "oat flour"],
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
      const hasIngredient = normalizedInventory.some(invIng =>
        invIng.includes(recipeIng) || recipeIng.includes(invIng)
      );

      if (hasIngredient) {
        available.push(recipeIng);
      } else {
        // Check for substitutions
        const possibleSubs = SUBSTITUTIONS[recipeIng] || [];
        const foundSub = possibleSubs.find(sub =>
          normalizedInventory.some(invIng =>
            invIng.includes(this.normalizeIngredient(sub))
          )
        );

        if (foundSub) {
          available.push(recipeIng);
          substitutions.push({
            original: recipeIng,
            substitute: foundSub,
          });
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
