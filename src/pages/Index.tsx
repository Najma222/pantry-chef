import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { MealPlannerAgent, DayPlan, MealScore } from "@/utils/mealPlannerAgent";
import { ChefHat, Plus, X, Calendar, TrendingUp, Clock, Flame, Star, LogOut, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { RatingDialog } from "@/components/RatingDialog";

const Index = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  
  const [inventory, setInventory] = useState<string[]>([]);
  const [inventoryInput, setInventoryInput] = useState("");
  const [preferences, setPreferences] = useState<{ 
    dietary: string[]; 
    preferredIngredients?: string[];
    dislikedIngredients?: string[];
  }>({ dietary: [] });
  const [nutritionalGoals, setNutritionalGoals] = useState({
    maxCalories: "",
    minProtein: "",
    maxCarbs: "",
  });
  const [mealPlan, setMealPlan] = useState<DayPlan[] | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<MealScore | null>(null);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [mealHistory, setMealHistory] = useState<string[]>([]);
  const [planDays, setPlanDays] = useState(1);
  const [showPlan, setShowPlan] = useState(false);
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [learningAI, setLearningAI] = useState(false);
  const [loadingPrefs, setLoadingPrefs] = useState(false);

  const dietaryOptions = ["vegan", "vegetarian", "gluten-free", "keto", "low-carb"];

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  // Load user preferences and inventory from database
  useEffect(() => {
    if (user) {
      loadUserPreferences();
      loadUserInventory();
    }
  }, [user]);

  const loadUserInventory = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from("user_inventory")
        .select("ingredient")
        .eq("user_id", user.id);

      if (error) throw error;

      if (data && data.length > 0) {
        setInventory(data.map(item => item.ingredient));
      }
    } catch (error: any) {
      console.error("Error loading inventory:", error);
    }
  };

  const loadUserPreferences = async () => {
    if (!user) return;
    
    setLoadingPrefs(true);
    try {
      const { data, error } = await supabase
        .from("user_preferences")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (error) throw error;

      if (data) {
        // Load dietary restrictions
        const dietary = data.dietary_restrictions && Array.isArray(data.dietary_restrictions) 
          ? data.dietary_restrictions as string[] 
          : [];
        
        // Load preferred and disliked ingredients
        const preferredIngredients = data.preferred_ingredients && Array.isArray(data.preferred_ingredients)
          ? data.preferred_ingredients as string[]
          : [];
        
        const dislikedIngredients = data.disliked_ingredients && Array.isArray(data.disliked_ingredients)
          ? data.disliked_ingredients as string[]
          : [];
          
        setPreferences({ 
          dietary, 
          preferredIngredients,
          dislikedIngredients
        });
        
        // Load nutritional goals
        if (data.nutritional_goals) {
          const goals = data.nutritional_goals as any;
          setNutritionalGoals({
            maxCalories: goals.maxCalories?.toString() || "",
            minProtein: goals.minProtein?.toString() || "",
            maxCarbs: goals.maxCarbs?.toString() || "",
          });
        }

        // Show learned preferences toast if available
        if (preferredIngredients.length > 0 || dislikedIngredients.length > 0) {
          const parts = [];
          if (preferredIngredients.length > 0) {
            parts.push(`Likes: ${preferredIngredients.slice(0, 3).join(", ")}`);
          }
          if (dislikedIngredients.length > 0) {
            parts.push(`Avoids: ${dislikedIngredients.slice(0, 2).join(", ")}`);
          }
          toast.success("Loaded your learned preferences!", {
            description: parts.join(" | ")
          });
        }
      }
    } catch (error: any) {
      console.error("Error loading preferences:", error);
    } finally {
      setLoadingPrefs(false);
    }
  };

  const addInventoryItem = async () => {
    if (inventoryInput.trim() && user) {
      const ingredient = inventoryInput.trim();
      
      try {
        const { error } = await supabase
          .from("user_inventory")
          .insert({ user_id: user.id, ingredient });

        if (error) throw error;
        
        setInventory([...inventory, ingredient]);
        setInventoryInput("");
        toast.success(`Added ${ingredient} to inventory`);
      } catch (error: any) {
        console.error("Error adding inventory item:", error);
        toast.error("Failed to save ingredient");
      }
    }
  };

  const removeInventoryItem = async (index: number) => {
    if (!user) return;
    
    const item = inventory[index];
    
    try {
      const { error } = await supabase
        .from("user_inventory")
        .delete()
        .eq("user_id", user.id)
        .eq("ingredient", item);

      if (error) throw error;
      
      setInventory(inventory.filter((_, i) => i !== index));
      toast.success(`Removed ${item} from inventory`);
    } catch (error: any) {
      console.error("Error removing inventory item:", error);
      toast.error("Failed to remove ingredient");
    }
  };

  const toggleDietary = async (option: string) => {
    const newDietary = preferences.dietary.includes(option)
      ? preferences.dietary.filter((d) => d !== option)
      : [...preferences.dietary, option];
    
    setPreferences({ ...preferences, dietary: newDietary });

    // Save to database
    if (user) {
      try {
        await supabase
          .from("user_preferences")
          .update({ dietary_restrictions: newDietary })
          .eq("user_id", user.id);
      } catch (error) {
        console.error("Error saving dietary preferences:", error);
      }
    }
  };

  const generatePlan = async () => {
    if (inventory.length === 0) {
      toast.error("Please add some ingredients first!");
      return;
    }

    if (!user) {
      toast.error("Please sign in to generate meal plans");
      return;
    }

    const goals = {
      maxCalories: nutritionalGoals.maxCalories ? parseInt(nutritionalGoals.maxCalories) : null,
      minProtein: nutritionalGoals.minProtein ? parseInt(nutritionalGoals.minProtein) : null,
      maxCarbs: nutritionalGoals.maxCarbs ? parseInt(nutritionalGoals.maxCarbs) : null,
    };

    // Save nutritional goals to database
    await supabase
      .from("user_preferences")
      .update({ nutritional_goals: goals })
      .eq("user_id", user.id);

    const agent = new MealPlannerAgent(inventory, preferences, goals, mealHistory);
    const plan = agent.generateMealPlan(planDays);
    setMealPlan(plan);

    // Save meal plan to database
    const mealHistoryEntries = [];
    plan.forEach((day) => {
      Object.entries(day.meals).forEach(([mealType, meal]) => {
        if (meal) {
          mealHistoryEntries.push({
            user_id: user.id,
            recipe_id: meal.recipe.id,
            recipe_name: meal.recipe.name,
            meal_type: mealType,
            planned_date: new Date(Date.now() + (day.day - 1) * 86400000).toISOString().split('T')[0],
          });
          
          if (!mealHistory.includes(meal.recipe.id)) {
            setMealHistory([...mealHistory, meal.recipe.id]);
          }
        }
      });
    });

    if (mealHistoryEntries.length > 0) {
      await supabase.from("meal_history").insert(mealHistoryEntries);
    }

    setShowPlan(true);
    toast.success(`Generated ${planDays}-day meal plan!`);
  };

  const viewRecipe = (mealScore: MealScore) => {
    setSelectedRecipe(mealScore);
    setShowRecipeModal(true);
  };

  const openRatingDialog = () => {
    setShowRecipeModal(false);
    setRatingDialogOpen(true);
  };

  const learnPreferences = async () => {
    if (!user) return;

    setLearningAI(true);
    toast.info("AI is analyzing your preferences...");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const { data, error } = await supabase.functions.invoke("learn-preferences", {
        headers: {
          Authorization: `Bearer ${session?.access_token}`,
        },
      });

      if (error) throw error;

      toast.success("AI has learned your preferences!", {
        description: "Your future meal plans will be more personalized.",
      });

      // Reload preferences
      await loadUserPreferences();
    } catch (error: any) {
      console.error("Error learning preferences:", error);
      toast.error("Failed to learn preferences", {
        description: error.message,
      });
    } finally {
      setLearningAI(false);
    }
  };

  const clearData = () => {
    setInventory([]);
    setMealPlan(null);
    setShowPlan(false);
    toast.success("Inventory and plan cleared!");
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  if (authLoading || loadingPrefs) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ChefHat className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (showPlan && mealPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              onClick={() => setShowPlan(false)}
              className="hover:bg-primary/10"
            >
              ← Back to Planning
            </Button>
            <h1 className="text-3xl font-bold text-foreground">Your Meal Plan</h1>
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-6">
            {mealPlan.map((dayPlan) => (
              <Card key={dayPlan.day} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <Calendar className="h-6 w-6 text-primary" />
                      Day {dayPlan.day}
                    </CardTitle>
                    <div className="flex gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Flame className="h-4 w-4 text-primary" />
                        {dayPlan.dailyNutrition.calories} cal
                      </span>
                      <span className="font-semibold">
                        💪 {dayPlan.dailyNutrition.protein}g protein
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {["breakfast", "lunch", "dinner"].map((mealType) => {
                    const meal = dayPlan.meals[mealType as keyof typeof dayPlan.meals];
                    if (!meal) return null;

                    return (
                      <Card
                        key={mealType}
                        className="cursor-pointer hover:shadow-md transition-all hover:scale-[1.02]"
                        onClick={() => viewRecipe(meal)}
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <Badge variant="secondary" className="mb-2">
                                {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                              </Badge>
                              <h3 className="text-lg font-semibold text-foreground">
                                {meal.recipe.name}
                              </h3>
                            </div>
                            <Badge
                              variant={meal.score >= 80 ? "default" : "outline"}
                              className="flex items-center gap-1"
                            >
                              <TrendingUp className="h-3 w-3" />
                              {meal.score.toFixed(0)}% match
                            </Badge>
                          </div>

                          <div className="flex gap-4 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <Flame className="h-4 w-4" /> {meal.recipe.calories} cal
                            </span>
                            <span>💪 {meal.recipe.protein}g protein</span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" /> {meal.recipe.prepTime + meal.recipe.cookTime} min
                            </span>
                          </div>

                          {meal.ingredientMatch.matchPercentage < 100 && (
                            <div className="space-y-2">
                              {meal.ingredientMatch.missing.length > 0 && (
                                <p className="text-xs text-muted-foreground">
                                  Missing: {meal.ingredientMatch.missing.join(", ")}
                                </p>
                              )}
                              {meal.ingredientMatch.substitutions.length > 0 && (
                                <div className="text-xs">
                                  <span className="text-success font-medium">Substitutions:</span>{" "}
                                  {meal.ingredientMatch.substitutions.map((sub, i) => (
                                    <span key={i}>
                                      {sub.original} → {sub.substitute}
                                      {i < meal.ingredientMatch.substitutions.length - 1 ? ", " : ""}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recipe Detail Modal */}
        <Dialog open={showRecipeModal} onOpenChange={setShowRecipeModal}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" aria-describedby="recipe-dialog-description-plan">
            {selectedRecipe && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedRecipe.recipe.name}</DialogTitle>
                </DialogHeader>
                <p id="recipe-dialog-description-plan" className="sr-only">
                  Recipe details including nutrition, ingredients, and cooking instructions
                </p>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="secondary">
                      <Clock className="h-3 w-3 mr-1" />
                      Prep: {selectedRecipe.recipe.prepTime} min
                    </Badge>
                    <Badge variant="secondary">
                      <Clock className="h-3 w-3 mr-1" />
                      Cook: {selectedRecipe.recipe.cookTime} min
                    </Badge>
                    <Badge variant="secondary">Serves {selectedRecipe.recipe.servings}</Badge>
                    <Badge variant="default">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {selectedRecipe.score.toFixed(0)}% match
                    </Badge>
                  </div>

                  <Button onClick={openRatingDialog} variant="outline" className="w-full gap-2">
                    <Star className="h-4 w-4" />
                    Rate This Recipe
                  </Button>

                  {selectedRecipe.recipe.dietaryFlags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedRecipe.recipe.dietaryFlags.map((flag) => (
                        <Badge key={flag} variant="outline">
                          🌱 {flag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Nutrition Facts</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">
                          {selectedRecipe.recipe.calories}
                        </div>
                        <div className="text-sm text-muted-foreground">Calories</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-secondary">
                          {selectedRecipe.recipe.protein}g
                        </div>
                        <div className="text-sm text-muted-foreground">Protein</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">
                          {selectedRecipe.recipe.carbs}g
                        </div>
                        <div className="text-sm text-muted-foreground">Carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-warning">
                          {selectedRecipe.recipe.fat}g
                        </div>
                        <div className="text-sm text-muted-foreground">Fat</div>
                      </div>
                    </CardContent>
                  </Card>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
                    <ul className="space-y-2">
                      {selectedRecipe.recipe.ingredients.map((ing, i) => {
                        const isAvailable = selectedRecipe.ingredientMatch.available.some((avail) =>
                          avail.includes(ing.name.toLowerCase())
                        );
                        return (
                          <li key={i} className="flex items-start gap-2">
                            <span className={isAvailable ? "text-success" : "text-muted-foreground"}>
                              {isAvailable ? "✓" : "○"}
                            </span>
                            <span className={isAvailable ? "" : "text-muted-foreground"}>
                              {ing.amount} {ing.name}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Instructions</h3>
                    <ol className="space-y-3">
                      {selectedRecipe.recipe.instructions.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center shrink-0">
                            {i + 1}
                          </Badge>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Rating Dialog */}
        {selectedRecipe && user && (
          <RatingDialog
            open={ratingDialogOpen}
            onOpenChange={setRatingDialogOpen}
            recipeId={selectedRecipe.recipe.id}
            recipeName={selectedRecipe.recipe.name}
            userId={user.id}
            onRated={() => {
              toast.success("Thanks for rating! This helps improve your recommendations.");
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="flex justify-between items-start mb-8">
          <div className="text-center flex-1">
            <div className="flex items-center justify-center gap-3 mb-4">
              <ChefHat className="h-12 w-12 text-primary" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                AI Meal Planner
              </h1>
            </div>
            <p className="text-xl text-muted-foreground">
              Smart meal planning with personalized AI recommendations
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={handleSignOut}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>

        {/* AI Learning Button */}
        <Card className="mb-6 shadow-lg bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">AI Preference Learning</h3>
              <p className="text-sm text-muted-foreground">
                Let AI analyze your meal history and ratings to improve recommendations
              </p>
            </div>
            <Button onClick={learnPreferences} disabled={learningAI} className="gap-2">
              <Sparkles className="h-4 w-4" />
              {learningAI ? "Learning..." : "Learn My Preferences"}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Inventory Section */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                🥘 Your Ingredients
              </CardTitle>
              <CardDescription>Add the ingredients you have available</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Add ingredient (e.g., eggs, chicken, tomatoes)"
                  value={inventoryInput}
                  onChange={(e) => setInventoryInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addInventoryItem()}
                  className="flex-1"
                />
                <Button onClick={addInventoryItem} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 min-h-[60px]">
                {inventory.length === 0 ? (
                  <p className="text-sm text-muted-foreground w-full text-center py-4">
                    No ingredients added yet
                  </p>
                ) : (
                  inventory.map((item, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-sm py-2 px-3 cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                      onClick={() => removeInventoryItem(index)}
                    >
                      {item} <X className="h-3 w-3 ml-1" />
                    </Badge>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Dietary Preferences */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">🌱 Dietary Preferences</CardTitle>
              <CardDescription>Select any dietary restrictions or preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map((option) => (
                  <Badge
                    key={option}
                    variant={preferences.dietary.includes(option) ? "default" : "outline"}
                    className="text-sm py-2 px-4 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => toggleDietary(option)}
                  >
                    {option}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Nutritional Goals */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">🎯 Nutritional Goals</CardTitle>
              <CardDescription>Set optional nutritional targets per meal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Calories</label>
                  <Input
                    type="number"
                    placeholder="e.g., 500"
                    value={nutritionalGoals.maxCalories}
                    onChange={(e) =>
                      setNutritionalGoals({ ...nutritionalGoals, maxCalories: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Min Protein (g)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 20"
                    value={nutritionalGoals.minProtein}
                    onChange={(e) =>
                      setNutritionalGoals({ ...nutritionalGoals, minProtein: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Carbs (g)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 50"
                    value={nutritionalGoals.maxCarbs}
                    onChange={(e) =>
                      setNutritionalGoals({ ...nutritionalGoals, maxCarbs: e.target.value })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plan Duration */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">📅 Plan Duration</CardTitle>
              <CardDescription>How many days should we plan for?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                {[1, 3, 7].map((days) => (
                  <Badge
                    key={days}
                    variant={planDays === days ? "default" : "outline"}
                    className="text-base py-3 px-6 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setPlanDays(days)}
                  >
                    {days} {days === 1 ? "Day" : "Days"}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={generatePlan}
              size="lg"
              className="flex-1 text-lg py-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChefHat className="mr-2 h-5 w-5" />
              Generate Meal Plan
            </Button>
            <Button
              onClick={clearData}
              size="lg"
              variant="outline"
              className="hover:bg-destructive hover:text-destructive-foreground"
            >
              Clear All
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={showRecipeModal} onOpenChange={setShowRecipeModal}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" aria-describedby="recipe-dialog-description">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedRecipe.recipe.name}</DialogTitle>
              </DialogHeader>
              <p id="recipe-dialog-description" className="sr-only">
                Recipe details including nutrition, ingredients, and cooking instructions
              </p>

              <div className="space-y-6">
                {/* Recipe Info */}
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    Prep: {selectedRecipe.recipe.prepTime} min
                  </Badge>
                  <Badge variant="secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    Cook: {selectedRecipe.recipe.cookTime} min
                  </Badge>
                  <Badge variant="secondary">Serves {selectedRecipe.recipe.servings}</Badge>
                  <Badge variant="default">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {selectedRecipe.score.toFixed(0)}% match
                  </Badge>
                </div>

                {/* Rating Button */}
                <Button onClick={openRatingDialog} variant="outline" className="w-full gap-2">
                  <Star className="h-4 w-4" />
                  Rate This Recipe
                </Button>

                {/* Dietary Tags */}
                {selectedRecipe.recipe.dietaryFlags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedRecipe.recipe.dietaryFlags.map((flag) => (
                      <Badge key={flag} variant="outline">
                        🌱 {flag}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Nutrition */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Nutrition Facts</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">
                        {selectedRecipe.recipe.calories}
                      </div>
                      <div className="text-sm text-muted-foreground">Calories</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">
                        {selectedRecipe.recipe.protein}g
                      </div>
                      <div className="text-sm text-muted-foreground">Protein</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">
                        {selectedRecipe.recipe.carbs}g
                      </div>
                      <div className="text-sm text-muted-foreground">Carbs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-warning">
                        {selectedRecipe.recipe.fat}g
                      </div>
                      <div className="text-sm text-muted-foreground">Fat</div>
                    </div>
                  </CardContent>
                </Card>

                {/* Ingredients */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
                  <ul className="space-y-2">
                    {selectedRecipe.recipe.ingredients.map((ing, i) => {
                      const isAvailable = selectedRecipe.ingredientMatch.available.some((avail) =>
                        avail.includes(ing.name.toLowerCase())
                      );
                      return (
                        <li key={i} className="flex items-start gap-2">
                          <span className={isAvailable ? "text-success" : "text-muted-foreground"}>
                            {isAvailable ? "✓" : "○"}
                          </span>
                          <span className={isAvailable ? "" : "text-muted-foreground"}>
                            {ing.amount} {ing.name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Instructions</h3>
                  <ol className="space-y-3">
                    {selectedRecipe.recipe.instructions.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center shrink-0">
                          {i + 1}
                        </Badge>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Rating Dialog */}
      {selectedRecipe && user && (
        <RatingDialog
          open={ratingDialogOpen}
          onOpenChange={setRatingDialogOpen}
          recipeId={selectedRecipe.recipe.id}
          recipeName={selectedRecipe.recipe.name}
          userId={user.id}
          onRated={() => {
            toast.success("Thanks for rating! This helps improve your recommendations.");
          }}
        />
      )}
    </div>
  );
};

export default Index;