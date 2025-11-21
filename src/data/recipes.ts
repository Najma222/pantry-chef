export interface Recipe {
  id: string;
  name: string;
  ingredients: { name: string; amount: string }[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[];
  dietaryFlags: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: "1",
    name: "Classic Scrambled Eggs",
    ingredients: [
      { name: "eggs", amount: "3" },
      { name: "butter", amount: "1 tbsp" },
      { name: "milk", amount: "2 tbsp" },
      { name: "salt", amount: "pinch" },
      { name: "pepper", amount: "pinch" }
    ],
    instructions: [
      "Beat eggs with milk, salt, and pepper",
      "Melt butter in a non-stick pan over medium heat",
      "Pour in egg mixture and gently stir",
      "Cook until soft and fluffy, about 3-4 minutes"
    ],
    prepTime: 5,
    cookTime: 5,
    servings: 1,
    calories: 280,
    protein: 18,
    carbs: 3,
    fat: 22,
    tags: ["breakfast", "quick", "protein"],
    dietaryFlags: ["vegetarian", "gluten-free"]
  },
  {
    id: "2",
    name: "Avocado Toast",
    ingredients: [
      { name: "bread", amount: "2 slices" },
      { name: "avocado", amount: "1" },
      { name: "lemon juice", amount: "1 tsp" },
      { name: "salt", amount: "pinch" },
      { name: "pepper", amount: "pinch" },
      { name: "olive oil", amount: "drizzle" }
    ],
    instructions: [
      "Toast bread until golden",
      "Mash avocado with lemon juice, salt, and pepper",
      "Spread avocado mixture on toast",
      "Drizzle with olive oil"
    ],
    prepTime: 5,
    cookTime: 3,
    servings: 1,
    calories: 320,
    protein: 8,
    carbs: 36,
    fat: 18,
    tags: ["breakfast", "lunch", "quick"],
    dietaryFlags: ["vegetarian", "vegan"]
  },
  {
    id: "3",
    name: "Chicken Caesar Salad",
    ingredients: [
      { name: "chicken breast", amount: "200g" },
      { name: "romaine lettuce", amount: "2 cups" },
      { name: "parmesan cheese", amount: "30g" },
      { name: "croutons", amount: "1/2 cup" },
      { name: "caesar dressing", amount: "3 tbsp" },
      { name: "olive oil", amount: "1 tbsp" }
    ],
    instructions: [
      "Season and cook chicken in olive oil until done, about 6-8 minutes per side",
      "Let chicken rest then slice",
      "Chop romaine lettuce",
      "Toss lettuce with dressing",
      "Top with chicken, parmesan, and croutons"
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 1,
    calories: 520,
    protein: 42,
    carbs: 18,
    fat: 32,
    tags: ["lunch", "dinner", "protein"],
    dietaryFlags: ["gluten-free"]
  },
  {
    id: "4",
    name: "Vegetable Stir Fry",
    ingredients: [
      { name: "broccoli", amount: "1 cup" },
      { name: "bell peppers", amount: "1" },
      { name: "carrots", amount: "1" },
      { name: "soy sauce", amount: "2 tbsp" },
      { name: "garlic", amount: "2 cloves" },
      { name: "ginger", amount: "1 tsp" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Heat oil in a wok or large pan",
      "Add minced garlic and ginger, stir for 30 seconds",
      "Add vegetables and stir fry for 5-7 minutes",
      "Add soy sauce and toss to coat",
      "Serve hot"
    ],
    prepTime: 10,
    cookTime: 10,
    servings: 2,
    calories: 180,
    protein: 5,
    carbs: 22,
    fat: 10,
    tags: ["lunch", "dinner", "vegetarian"],
    dietaryFlags: ["vegetarian", "vegan"]
  },
  {
    id: "5",
    name: "Grilled Salmon with Asparagus",
    ingredients: [
      { name: "salmon", amount: "200g" },
      { name: "asparagus", amount: "8 spears" },
      { name: "lemon", amount: "1" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "garlic", amount: "2 cloves" },
      { name: "salt", amount: "to taste" },
      { name: "pepper", amount: "to taste" }
    ],
    instructions: [
      "Preheat grill or oven to 400°F",
      "Season salmon with salt, pepper, and minced garlic",
      "Toss asparagus with olive oil, salt, and pepper",
      "Grill salmon for 4-5 minutes per side",
      "Grill asparagus for 3-4 minutes",
      "Serve with lemon wedges"
    ],
    prepTime: 10,
    cookTime: 12,
    servings: 1,
    calories: 420,
    protein: 38,
    carbs: 8,
    fat: 28,
    tags: ["dinner", "healthy", "protein"],
    dietaryFlags: ["gluten-free", "keto", "low-carb"]
  },
  {
    id: "6",
    name: "Greek Yogurt Parfait",
    ingredients: [
      { name: "greek yogurt", amount: "1 cup" },
      { name: "berries", amount: "1/2 cup" },
      { name: "granola", amount: "1/4 cup" },
      { name: "honey", amount: "1 tbsp" }
    ],
    instructions: [
      "Layer yogurt in a glass or bowl",
      "Add berries on top",
      "Sprinkle with granola",
      "Drizzle with honey"
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    calories: 280,
    protein: 18,
    carbs: 42,
    fat: 6,
    tags: ["breakfast", "snack", "quick"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "7",
    name: "Pasta Primavera",
    ingredients: [
      { name: "pasta", amount: "200g" },
      { name: "zucchini", amount: "1" },
      { name: "tomatoes", amount: "2" },
      { name: "bell peppers", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "olive oil", amount: "3 tbsp" },
      { name: "basil", amount: "1/4 cup" },
      { name: "parmesan cheese", amount: "30g" }
    ],
    instructions: [
      "Cook pasta according to package directions",
      "Sauté garlic in olive oil",
      "Add chopped vegetables and cook for 5-7 minutes",
      "Toss vegetables with cooked pasta",
      "Add fresh basil and parmesan",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    calories: 420,
    protein: 14,
    carbs: 62,
    fat: 14,
    tags: ["lunch", "dinner", "vegetarian"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "8",
    name: "Beef Tacos",
    ingredients: [
      { name: "ground beef", amount: "300g" },
      { name: "taco shells", amount: "6" },
      { name: "lettuce", amount: "1 cup" },
      { name: "tomatoes", amount: "2" },
      { name: "cheese", amount: "1/2 cup" },
      { name: "onion", amount: "1/2" },
      { name: "taco seasoning", amount: "2 tbsp" }
    ],
    instructions: [
      "Brown ground beef in a pan",
      "Add taco seasoning and water, simmer for 5 minutes",
      "Warm taco shells",
      "Chop lettuce, tomatoes, and onion",
      "Assemble tacos with beef and toppings"
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 3,
    calories: 380,
    protein: 24,
    carbs: 28,
    fat: 20,
    tags: ["dinner", "quick"],
    dietaryFlags: []
  },
  {
    id: "9",
    name: "Quinoa Buddha Bowl",
    ingredients: [
      { name: "quinoa", amount: "1 cup" },
      { name: "chickpeas", amount: "1 cup" },
      { name: "sweet potato", amount: "1" },
      { name: "kale", amount: "2 cups" },
      { name: "avocado", amount: "1/2" },
      { name: "tahini", amount: "2 tbsp" },
      { name: "lemon juice", amount: "1 tbsp" }
    ],
    instructions: [
      "Cook quinoa according to package directions",
      "Roast diced sweet potato at 400°F for 25 minutes",
      "Massage kale with a bit of olive oil",
      "Arrange quinoa, sweet potato, chickpeas, and kale in a bowl",
      "Top with sliced avocado",
      "Mix tahini with lemon juice and drizzle over bowl"
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 2,
    calories: 480,
    protein: 16,
    carbs: 68,
    fat: 18,
    tags: ["lunch", "dinner", "healthy"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "10",
    name: "Chicken Fajitas",
    ingredients: [
      { name: "chicken breast", amount: "300g" },
      { name: "bell peppers", amount: "2" },
      { name: "onion", amount: "1" },
      { name: "tortillas", amount: "6" },
      { name: "fajita seasoning", amount: "2 tbsp" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "lime", amount: "1" }
    ],
    instructions: [
      "Slice chicken, peppers, and onion into strips",
      "Season chicken with fajita seasoning",
      "Heat oil in a large pan",
      "Cook chicken until done, about 6-8 minutes",
      "Add peppers and onion, cook for 5 minutes",
      "Warm tortillas and serve with chicken and vegetables",
      "Squeeze lime juice over top"
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    calories: 420,
    protein: 32,
    carbs: 45,
    fat: 12,
    tags: ["dinner", "mexican"],
    dietaryFlags: []
  },
  {
    id: "11",
    name: "Caprese Salad",
    ingredients: [
      { name: "tomatoes", amount: "3 large" },
      { name: "mozzarella cheese", amount: "200g" },
      { name: "basil", amount: "1/4 cup" },
      { name: "olive oil", amount: "3 tbsp" },
      { name: "balsamic vinegar", amount: "1 tbsp" },
      { name: "salt", amount: "to taste" },
      { name: "pepper", amount: "to taste" }
    ],
    instructions: [
      "Slice tomatoes and mozzarella into 1/4 inch rounds",
      "Arrange alternating slices on a plate",
      "Tear basil leaves and scatter over",
      "Drizzle with olive oil and balsamic vinegar",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    calories: 320,
    protein: 18,
    carbs: 10,
    fat: 24,
    tags: ["lunch", "appetizer", "quick"],
    dietaryFlags: ["vegetarian", "gluten-free", "keto", "low-carb"]
  },
  {
    id: "12",
    name: "Turkey Sandwich",
    ingredients: [
      { name: "bread", amount: "2 slices" },
      { name: "turkey", amount: "100g" },
      { name: "lettuce", amount: "2 leaves" },
      { name: "tomatoes", amount: "2 slices" },
      { name: "cheese", amount: "1 slice" },
      { name: "mayo", amount: "1 tbsp" },
      { name: "mustard", amount: "1 tsp" }
    ],
    instructions: [
      "Toast bread if desired",
      "Spread mayo and mustard on bread",
      "Layer turkey, cheese, lettuce, and tomato",
      "Top with second slice of bread",
      "Cut in half and serve"
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    calories: 420,
    protein: 28,
    carbs: 38,
    fat: 18,
    tags: ["lunch", "quick"],
    dietaryFlags: []
  },
  {
    id: "13",
    name: "Lentil Soup",
    ingredients: [
      { name: "lentils", amount: "1 cup" },
      { name: "carrots", amount: "2" },
      { name: "celery", amount: "2 stalks" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "vegetable broth", amount: "4 cups" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "cumin", amount: "1 tsp" }
    ],
    instructions: [
      "Dice carrots, celery, and onion",
      "Sauté vegetables in olive oil until soft",
      "Add minced garlic and cumin, cook for 1 minute",
      "Add lentils and broth",
      "Simmer for 30-35 minutes until lentils are tender",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 40,
    servings: 4,
    calories: 280,
    protein: 16,
    carbs: 42,
    fat: 6,
    tags: ["lunch", "dinner", "healthy"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "14",
    name: "Baked Chicken Thighs",
    ingredients: [
      { name: "chicken thighs", amount: "4 pieces" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "garlic powder", amount: "1 tsp" },
      { name: "paprika", amount: "1 tsp" },
      { name: "salt", amount: "1 tsp" },
      { name: "pepper", amount: "1/2 tsp" },
      { name: "lemon", amount: "1" }
    ],
    instructions: [
      "Preheat oven to 425°F",
      "Pat chicken dry and place in baking dish",
      "Mix olive oil with spices",
      "Brush mixture over chicken",
      "Bake for 35-40 minutes until golden",
      "Squeeze lemon juice over before serving"
    ],
    prepTime: 10,
    cookTime: 40,
    servings: 2,
    calories: 520,
    protein: 42,
    carbs: 2,
    fat: 38,
    tags: ["dinner", "protein"],
    dietaryFlags: ["gluten-free", "keto", "low-carb"]
  },
  {
    id: "15",
    name: "Vegetable Omelette",
    ingredients: [
      { name: "eggs", amount: "3" },
      { name: "bell peppers", amount: "1/2" },
      { name: "onion", amount: "1/4" },
      { name: "mushrooms", amount: "4" },
      { name: "cheese", amount: "30g" },
      { name: "butter", amount: "1 tbsp" },
      { name: "salt", amount: "pinch" },
      { name: "pepper", amount: "pinch" }
    ],
    instructions: [
      "Beat eggs with salt and pepper",
      "Sauté diced vegetables in butter until soft",
      "Pour eggs over vegetables",
      "Cook until edges set",
      "Add cheese and fold omelette in half",
      "Cook for 1-2 more minutes"
    ],
    prepTime: 5,
    cookTime: 8,
    servings: 1,
    calories: 380,
    protein: 24,
    carbs: 8,
    fat: 28,
    tags: ["breakfast", "lunch"],
    dietaryFlags: ["vegetarian", "gluten-free", "keto", "low-carb"]
  },
  {
    id: "16",
    name: "Smoothie Bowl",
    ingredients: [
      { name: "banana", amount: "2 frozen" },
      { name: "berries", amount: "1 cup" },
      { name: "greek yogurt", amount: "1/2 cup" },
      { name: "granola", amount: "1/4 cup" },
      { name: "nuts", amount: "2 tbsp" },
      { name: "honey", amount: "1 tbsp" }
    ],
    instructions: [
      "Blend frozen banana, berries, and yogurt until smooth",
      "Pour into a bowl",
      "Top with granola, nuts, and extra berries",
      "Drizzle with honey"
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    calories: 420,
    protein: 14,
    carbs: 72,
    fat: 10,
    tags: ["breakfast", "healthy"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "17",
    name: "Shrimp Scampi",
    ingredients: [
      { name: "shrimp", amount: "300g" },
      { name: "pasta", amount: "200g" },
      { name: "butter", amount: "3 tbsp" },
      { name: "garlic", amount: "4 cloves" },
      { name: "lemon", amount: "1" },
      { name: "white wine", amount: "1/4 cup" },
      { name: "parsley", amount: "2 tbsp" }
    ],
    instructions: [
      "Cook pasta according to package directions",
      "Melt butter in a large pan",
      "Add minced garlic and cook for 1 minute",
      "Add shrimp and cook until pink, about 3 minutes",
      "Add wine and lemon juice, simmer for 2 minutes",
      "Toss with pasta and garnish with parsley"
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    calories: 520,
    protein: 32,
    carbs: 58,
    fat: 18,
    tags: ["dinner", "seafood"],
    dietaryFlags: []
  },
  {
    id: "18",
    name: "Black Bean Burrito Bowl",
    ingredients: [
      { name: "rice", amount: "1 cup" },
      { name: "black beans", amount: "1 cup" },
      { name: "corn", amount: "1/2 cup" },
      { name: "avocado", amount: "1/2" },
      { name: "tomatoes", amount: "1" },
      { name: "lettuce", amount: "1 cup" },
      { name: "salsa", amount: "1/4 cup" },
      { name: "lime", amount: "1" }
    ],
    instructions: [
      "Cook rice according to package directions",
      "Warm black beans",
      "Dice tomatoes and lettuce",
      "Arrange rice, beans, corn, and vegetables in a bowl",
      "Top with sliced avocado and salsa",
      "Squeeze lime juice over everything"
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    calories: 480,
    protein: 14,
    carbs: 82,
    fat: 12,
    tags: ["lunch", "dinner"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "19",
    name: "Pork Chops with Apples",
    ingredients: [
      { name: "pork chops", amount: "2" },
      { name: "apples", amount: "2" },
      { name: "onion", amount: "1" },
      { name: "butter", amount: "2 tbsp" },
      { name: "thyme", amount: "1 tsp" },
      { name: "salt", amount: "to taste" },
      { name: "pepper", amount: "to taste" }
    ],
    instructions: [
      "Season pork chops with salt, pepper, and thyme",
      "Brown pork chops in butter, about 4 minutes per side",
      "Remove pork and set aside",
      "Sauté sliced apples and onion until soft",
      "Return pork to pan and cook for 5 more minutes",
      "Serve pork topped with apples and onion"
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    calories: 460,
    protein: 36,
    carbs: 28,
    fat: 24,
    tags: ["dinner"],
    dietaryFlags: ["gluten-free"]
  },
  {
    id: "20",
    name: "Chickpea Curry",
    ingredients: [
      { name: "chickpeas", amount: "2 cups" },
      { name: "coconut milk", amount: "1 cup" },
      { name: "tomatoes", amount: "2" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "ginger", amount: "1 tbsp" },
      { name: "curry powder", amount: "2 tbsp" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Sauté diced onion, garlic, and ginger in olive oil",
      "Add curry powder and cook for 1 minute",
      "Add chopped tomatoes and cook until soft",
      "Add chickpeas and coconut milk",
      "Simmer for 15-20 minutes",
      "Serve over rice"
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 3,
    calories: 380,
    protein: 12,
    carbs: 42,
    fat: 18,
    tags: ["dinner", "curry"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "21",
    name: "Pancakes",
    ingredients: [
      { name: "flour", amount: "1.5 cups" },
      { name: "milk", amount: "1 cup" },
      { name: "eggs", amount: "1" },
      { name: "butter", amount: "3 tbsp" },
      { name: "sugar", amount: "2 tbsp" },
      { name: "baking powder", amount: "1 tbsp" },
      { name: "maple syrup", amount: "for serving" }
    ],
    instructions: [
      "Mix flour, sugar, and baking powder",
      "Beat egg with milk and melted butter",
      "Combine wet and dry ingredients",
      "Heat a griddle or pan",
      "Pour batter to form pancakes",
      "Cook until bubbles form, flip and cook other side",
      "Serve with maple syrup"
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 3,
    calories: 320,
    protein: 8,
    carbs: 48,
    fat: 10,
    tags: ["breakfast"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "22",
    name: "Teriyaki Chicken",
    ingredients: [
      { name: "chicken breast", amount: "300g" },
      { name: "soy sauce", amount: "3 tbsp" },
      { name: "honey", amount: "2 tbsp" },
      { name: "ginger", amount: "1 tsp" },
      { name: "garlic", amount: "2 cloves" },
      { name: "sesame oil", amount: "1 tsp" },
      { name: "rice", amount: "1 cup" },
      { name: "broccoli", amount: "1 cup" }
    ],
    instructions: [
      "Mix soy sauce, honey, ginger, and garlic",
      "Marinate chicken for 15 minutes",
      "Cook rice and steam broccoli",
      "Heat sesame oil in a pan",
      "Cook chicken until done, about 6-8 minutes per side",
      "Brush with remaining marinade",
      "Serve over rice with broccoli"
    ],
    prepTime: 20,
    cookTime: 20,
    servings: 2,
    calories: 480,
    protein: 38,
    carbs: 62,
    fat: 8,
    tags: ["dinner", "asian"],
    dietaryFlags: []
  },
  {
    id: "23",
    name: "Greek Salad",
    ingredients: [
      { name: "cucumber", amount: "1" },
      { name: "tomatoes", amount: "2" },
      { name: "red onion", amount: "1/2" },
      { name: "feta cheese", amount: "100g" },
      { name: "olives", amount: "1/4 cup" },
      { name: "olive oil", amount: "3 tbsp" },
      { name: "lemon juice", amount: "1 tbsp" },
      { name: "oregano", amount: "1 tsp" }
    ],
    instructions: [
      "Dice cucumber, tomatoes, and red onion",
      "Combine in a large bowl",
      "Add olives and crumbled feta",
      "Whisk olive oil, lemon juice, and oregano",
      "Toss salad with dressing"
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    calories: 280,
    protein: 10,
    carbs: 14,
    fat: 22,
    tags: ["lunch", "salad"],
    dietaryFlags: ["vegetarian", "gluten-free", "keto", "low-carb"]
  },
  {
    id: "24",
    name: "Spaghetti Bolognese",
    ingredients: [
      { name: "ground beef", amount: "300g" },
      { name: "spaghetti", amount: "300g" },
      { name: "tomatoes", amount: "400g" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "tomato paste", amount: "2 tbsp" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "basil", amount: "1/4 cup" }
    ],
    instructions: [
      "Cook spaghetti according to package directions",
      "Brown ground beef in olive oil",
      "Add diced onion and garlic, cook until soft",
      "Add tomatoes and tomato paste",
      "Simmer for 20 minutes",
      "Toss with spaghetti",
      "Garnish with fresh basil"
    ],
    prepTime: 10,
    cookTime: 30,
    servings: 3,
    calories: 580,
    protein: 32,
    carbs: 68,
    fat: 20,
    tags: ["dinner", "italian"],
    dietaryFlags: []
  },
  {
    id: "25",
    name: "Tuna Salad",
    ingredients: [
      { name: "tuna", amount: "2 cans" },
      { name: "mayo", amount: "3 tbsp" },
      { name: "celery", amount: "2 stalks" },
      { name: "red onion", amount: "1/4" },
      { name: "lemon juice", amount: "1 tbsp" },
      { name: "lettuce", amount: "2 cups" },
      { name: "tomatoes", amount: "1" }
    ],
    instructions: [
      "Drain tuna and place in a bowl",
      "Add diced celery and red onion",
      "Mix in mayo and lemon juice",
      "Season with salt and pepper",
      "Serve over lettuce with tomato slices"
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    calories: 280,
    protein: 32,
    carbs: 8,
    fat: 14,
    tags: ["lunch", "quick"],
    dietaryFlags: ["gluten-free", "keto", "low-carb"]
  },
  {
    id: "26",
    name: "Vegetable Soup",
    ingredients: [
      { name: "carrots", amount: "2" },
      { name: "celery", amount: "2 stalks" },
      { name: "potatoes", amount: "2" },
      { name: "onion", amount: "1" },
      { name: "vegetable broth", amount: "6 cups" },
      { name: "garlic", amount: "2 cloves" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "thyme", amount: "1 tsp" }
    ],
    instructions: [
      "Dice all vegetables",
      "Sauté onion and garlic in olive oil",
      "Add remaining vegetables and broth",
      "Add thyme and season with salt and pepper",
      "Simmer for 30 minutes until vegetables are tender"
    ],
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    calories: 180,
    protein: 4,
    carbs: 32,
    fat: 6,
    tags: ["lunch", "dinner", "healthy"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "27",
    name: "BBQ Chicken Pizza",
    ingredients: [
      { name: "pizza dough", amount: "1" },
      { name: "chicken breast", amount: "200g" },
      { name: "bbq sauce", amount: "1/2 cup" },
      { name: "mozzarella cheese", amount: "1 cup" },
      { name: "red onion", amount: "1/2" },
      { name: "cilantro", amount: "2 tbsp" }
    ],
    instructions: [
      "Preheat oven to 450°F",
      "Cook and shred chicken, mix with half the BBQ sauce",
      "Roll out pizza dough",
      "Spread remaining BBQ sauce on dough",
      "Top with chicken, cheese, and sliced onion",
      "Bake for 12-15 minutes until golden",
      "Garnish with cilantro"
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    calories: 520,
    protein: 32,
    carbs: 58,
    fat: 18,
    tags: ["dinner", "pizza"],
    dietaryFlags: []
  },
  {
    id: "28",
    name: "Egg Fried Rice",
    ingredients: [
      { name: "rice", amount: "2 cups cooked" },
      { name: "eggs", amount: "2" },
      { name: "peas", amount: "1/2 cup" },
      { name: "carrots", amount: "1" },
      { name: "soy sauce", amount: "2 tbsp" },
      { name: "garlic", amount: "2 cloves" },
      { name: "sesame oil", amount: "1 tbsp" }
    ],
    instructions: [
      "Beat eggs and scramble in a wok",
      "Remove eggs and set aside",
      "Add sesame oil and minced garlic",
      "Add diced carrots and peas, stir fry for 3 minutes",
      "Add rice and soy sauce, mix well",
      "Add eggs back in and toss together"
    ],
    prepTime: 10,
    cookTime: 10,
    servings: 2,
    calories: 380,
    protein: 14,
    carbs: 58,
    fat: 10,
    tags: ["lunch", "dinner", "quick"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "29",
    name: "Roasted Vegetable Medley",
    ingredients: [
      { name: "sweet potato", amount: "1" },
      { name: "zucchini", amount: "1" },
      { name: "bell peppers", amount: "2" },
      { name: "red onion", amount: "1" },
      { name: "olive oil", amount: "3 tbsp" },
      { name: "garlic", amount: "3 cloves" },
      { name: "rosemary", amount: "1 tsp" }
    ],
    instructions: [
      "Preheat oven to 425°F",
      "Chop all vegetables into similar-sized pieces",
      "Toss with olive oil, minced garlic, and rosemary",
      "Spread on a baking sheet",
      "Roast for 30-35 minutes, stirring halfway",
      "Season with salt and pepper before serving"
    ],
    prepTime: 15,
    cookTime: 35,
    servings: 3,
    calories: 220,
    protein: 4,
    carbs: 32,
    fat: 10,
    tags: ["dinner", "side", "healthy"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "30",
    name: "Breakfast Burrito",
    ingredients: [
      { name: "tortillas", amount: "2" },
      { name: "eggs", amount: "3" },
      { name: "black beans", amount: "1/2 cup" },
      { name: "cheese", amount: "1/2 cup" },
      { name: "salsa", amount: "1/4 cup" },
      { name: "avocado", amount: "1/2" },
      { name: "olive oil", amount: "1 tbsp" }
    ],
    instructions: [
      "Scramble eggs in olive oil",
      "Warm tortillas",
      "Warm black beans",
      "Layer eggs, beans, cheese, and salsa on tortillas",
      "Add sliced avocado",
      "Roll up burritos and serve"
    ],
    prepTime: 5,
    cookTime: 8,
    servings: 2,
    calories: 480,
    protein: 22,
    carbs: 48,
    fat: 22,
    tags: ["breakfast"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "31",
    name: "Honey Garlic Salmon",
    ingredients: [
      { name: "salmon", amount: "250g" },
      { name: "honey", amount: "2 tbsp" },
      { name: "soy sauce", amount: "2 tbsp" },
      { name: "garlic", amount: "3 cloves" },
      { name: "ginger", amount: "1 tsp" },
      { name: "olive oil", amount: "1 tbsp" }
    ],
    instructions: [
      "Mix honey, soy sauce, minced garlic, and ginger",
      "Marinate salmon for 15 minutes",
      "Heat olive oil in a pan",
      "Cook salmon skin-side down for 4 minutes",
      "Flip and cook for 3-4 more minutes",
      "Brush with remaining marinade before serving"
    ],
    prepTime: 20,
    cookTime: 10,
    servings: 2,
    calories: 380,
    protein: 32,
    carbs: 18,
    fat: 20,
    tags: ["dinner", "seafood"],
    dietaryFlags: ["gluten-free"]
  },
  {
    id: "32",
    name: "Margherita Pizza",
    ingredients: [
      { name: "pizza dough", amount: "1" },
      { name: "tomato sauce", amount: "1/2 cup" },
      { name: "mozzarella cheese", amount: "200g" },
      { name: "tomatoes", amount: "2" },
      { name: "basil", amount: "1/4 cup" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Preheat oven to 475°F",
      "Roll out pizza dough",
      "Spread tomato sauce on dough",
      "Top with sliced mozzarella and tomatoes",
      "Drizzle with olive oil",
      "Bake for 10-12 minutes until crust is golden",
      "Top with fresh basil before serving"
    ],
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    calories: 480,
    protein: 22,
    carbs: 58,
    fat: 18,
    tags: ["dinner", "pizza"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "33",
    name: "Chicken Noodle Soup",
    ingredients: [
      { name: "chicken breast", amount: "200g" },
      { name: "noodles", amount: "200g" },
      { name: "carrots", amount: "2" },
      { name: "celery", amount: "2 stalks" },
      { name: "onion", amount: "1" },
      { name: "chicken broth", amount: "6 cups" },
      { name: "garlic", amount: "2 cloves" }
    ],
    instructions: [
      "Cook chicken in broth until done, about 15 minutes",
      "Remove chicken, shred, and set aside",
      "Add diced vegetables to broth",
      "Simmer for 10 minutes",
      "Add noodles and cook according to package directions",
      "Return chicken to soup",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    calories: 320,
    protein: 24,
    carbs: 42,
    fat: 6,
    tags: ["lunch", "dinner", "comfort"],
    dietaryFlags: []
  },
  {
    id: "34",
    name: "Spinach and Feta Stuffed Chicken",
    ingredients: [
      { name: "chicken breast", amount: "2" },
      { name: "spinach", amount: "2 cups" },
      { name: "feta cheese", amount: "100g" },
      { name: "garlic", amount: "2 cloves" },
      { name: "olive oil", amount: "2 tbsp" },
      { name: "lemon", amount: "1" }
    ],
    instructions: [
      "Preheat oven to 375°F",
      "Sauté spinach with garlic until wilted",
      "Mix spinach with crumbled feta",
      "Cut a pocket in each chicken breast",
      "Stuff with spinach mixture",
      "Brush with olive oil and season",
      "Bake for 25-30 minutes",
      "Serve with lemon wedges"
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 2,
    calories: 420,
    protein: 48,
    carbs: 6,
    fat: 22,
    tags: ["dinner", "protein"],
    dietaryFlags: ["gluten-free", "keto", "low-carb"]
  },
  {
    id: "35",
    name: "Veggie Burger",
    ingredients: [
      { name: "black beans", amount: "1 cup" },
      { name: "breadcrumbs", amount: "1/2 cup" },
      { name: "onion", amount: "1/2" },
      { name: "garlic", amount: "2 cloves" },
      { name: "burger buns", amount: "2" },
      { name: "lettuce", amount: "2 leaves" },
      { name: "tomatoes", amount: "2 slices" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Mash black beans in a bowl",
      "Add breadcrumbs, diced onion, and minced garlic",
      "Form into patties",
      "Cook in olive oil for 4-5 minutes per side",
      "Toast burger buns",
      "Assemble burgers with lettuce and tomato"
    ],
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    calories: 380,
    protein: 14,
    carbs: 58,
    fat: 12,
    tags: ["lunch", "dinner"],
    dietaryFlags: ["vegetarian", "vegan"]
  },
  {
    id: "36",
    name: "Pesto Pasta",
    ingredients: [
      { name: "pasta", amount: "250g" },
      { name: "basil", amount: "2 cups" },
      { name: "parmesan cheese", amount: "50g" },
      { name: "pine nuts", amount: "1/4 cup" },
      { name: "garlic", amount: "2 cloves" },
      { name: "olive oil", amount: "1/2 cup" }
    ],
    instructions: [
      "Cook pasta according to package directions",
      "Blend basil, parmesan, pine nuts, and garlic in a food processor",
      "Slowly add olive oil while blending",
      "Toss hot pasta with pesto",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 12,
    servings: 3,
    calories: 520,
    protein: 16,
    carbs: 58,
    fat: 26,
    tags: ["lunch", "dinner", "italian"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "37",
    name: "Cobb Salad",
    ingredients: [
      { name: "chicken breast", amount: "200g" },
      { name: "lettuce", amount: "3 cups" },
      { name: "eggs", amount: "2" },
      { name: "bacon", amount: "4 strips" },
      { name: "avocado", amount: "1" },
      { name: "blue cheese", amount: "50g" },
      { name: "tomatoes", amount: "1" }
    ],
    instructions: [
      "Cook chicken and slice",
      "Hard boil eggs, peel and quarter",
      "Cook bacon until crispy, chop",
      "Chop lettuce and arrange in a bowl",
      "Top with rows of chicken, egg, bacon, avocado, cheese, and tomato",
      "Serve with dressing of choice"
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    calories: 580,
    protein: 42,
    carbs: 12,
    fat: 42,
    tags: ["lunch", "salad"],
    dietaryFlags: ["gluten-free", "keto", "low-carb"]
  },
  {
    id: "38",
    name: "Mushroom Risotto",
    ingredients: [
      { name: "arborio rice", amount: "1 cup" },
      { name: "mushrooms", amount: "300g" },
      { name: "vegetable broth", amount: "4 cups" },
      { name: "white wine", amount: "1/2 cup" },
      { name: "parmesan cheese", amount: "50g" },
      { name: "butter", amount: "2 tbsp" },
      { name: "onion", amount: "1" }
    ],
    instructions: [
      "Heat broth and keep warm",
      "Sauté sliced mushrooms, set aside",
      "Sauté diced onion in butter",
      "Add rice and toast for 2 minutes",
      "Add wine, stir until absorbed",
      "Add broth one ladle at a time, stirring constantly",
      "After 20 minutes, stir in mushrooms and parmesan"
    ],
    prepTime: 10,
    cookTime: 30,
    servings: 2,
    calories: 480,
    protein: 14,
    carbs: 68,
    fat: 14,
    tags: ["dinner", "italian"],
    dietaryFlags: ["vegetarian", "gluten-free"]
  },
  {
    id: "39",
    name: "Fish Tacos",
    ingredients: [
      { name: "white fish", amount: "300g" },
      { name: "tortillas", amount: "6" },
      { name: "cabbage", amount: "2 cups" },
      { name: "lime", amount: "2" },
      { name: "cilantro", amount: "1/4 cup" },
      { name: "mayo", amount: "3 tbsp" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Season fish with salt, pepper, and lime juice",
      "Cook fish in olive oil until flaky, about 4 minutes per side",
      "Mix mayo with lime juice for sauce",
      "Warm tortillas",
      "Shred cabbage",
      "Assemble tacos with fish, cabbage, sauce, and cilantro"
    ],
    prepTime: 10,
    cookTime: 10,
    servings: 3,
    calories: 380,
    protein: 28,
    carbs: 38,
    fat: 14,
    tags: ["lunch", "dinner", "seafood"],
    dietaryFlags: []
  },
  {
    id: "40",
    name: "Stuffed Bell Peppers",
    ingredients: [
      { name: "bell peppers", amount: "4" },
      { name: "ground beef", amount: "300g" },
      { name: "rice", amount: "1 cup cooked" },
      { name: "tomatoes", amount: "1 can" },
      { name: "onion", amount: "1" },
      { name: "cheese", amount: "1 cup" },
      { name: "garlic", amount: "2 cloves" }
    ],
    instructions: [
      "Preheat oven to 375°F",
      "Cut tops off peppers and remove seeds",
      "Brown ground beef with diced onion and garlic",
      "Mix beef with cooked rice and tomatoes",
      "Stuff peppers with mixture",
      "Top with cheese",
      "Bake for 30-35 minutes"
    ],
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    calories: 420,
    protein: 28,
    carbs: 32,
    fat: 20,
    tags: ["dinner"],
    dietaryFlags: ["gluten-free"]
  },
  {
    id: "41",
    name: "Tomato Basil Soup",
    ingredients: [
      { name: "tomatoes", amount: "6 large" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "vegetable broth", amount: "2 cups" },
      { name: "basil", amount: "1/2 cup" },
      { name: "cream", amount: "1/2 cup" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Roast tomatoes at 400°F for 20 minutes",
      "Sauté onion and garlic in olive oil",
      "Add roasted tomatoes and broth",
      "Simmer for 15 minutes",
      "Blend until smooth",
      "Stir in cream and fresh basil",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 40,
    servings: 4,
    calories: 180,
    protein: 4,
    carbs: 18,
    fat: 12,
    tags: ["lunch", "dinner", "comfort"],
    dietaryFlags: ["vegetarian", "gluten-free"]
  },
  {
    id: "42",
    name: "Chicken Parmesan",
    ingredients: [
      { name: "chicken breast", amount: "2" },
      { name: "breadcrumbs", amount: "1 cup" },
      { name: "parmesan cheese", amount: "1/2 cup" },
      { name: "mozzarella cheese", amount: "1 cup" },
      { name: "tomato sauce", amount: "1 cup" },
      { name: "eggs", amount: "2" },
      { name: "olive oil", amount: "3 tbsp" }
    ],
    instructions: [
      "Pound chicken to even thickness",
      "Dip in beaten eggs, then coat with breadcrumbs and parmesan",
      "Fry in olive oil until golden, about 5 minutes per side",
      "Place in baking dish, top with sauce and mozzarella",
      "Bake at 375°F for 15 minutes",
      "Serve over pasta"
    ],
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    calories: 620,
    protein: 52,
    carbs: 32,
    fat: 32,
    tags: ["dinner", "italian"],
    dietaryFlags: []
  },
  {
    id: "43",
    name: "Mediterranean Wrap",
    ingredients: [
      { name: "tortillas", amount: "2" },
      { name: "hummus", amount: "1/4 cup" },
      { name: "cucumber", amount: "1/2" },
      { name: "tomatoes", amount: "1" },
      { name: "feta cheese", amount: "50g" },
      { name: "olives", amount: "1/4 cup" },
      { name: "lettuce", amount: "1 cup" }
    ],
    instructions: [
      "Spread hummus on tortillas",
      "Layer with sliced cucumber and tomato",
      "Add crumbled feta and olives",
      "Top with lettuce",
      "Roll up tightly and slice in half"
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    calories: 320,
    protein: 12,
    carbs: 42,
    fat: 12,
    tags: ["lunch", "quick"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "44",
    name: "Beef and Broccoli",
    ingredients: [
      { name: "beef sirloin", amount: "300g" },
      { name: "broccoli", amount: "2 cups" },
      { name: "soy sauce", amount: "3 tbsp" },
      { name: "oyster sauce", amount: "2 tbsp" },
      { name: "garlic", amount: "3 cloves" },
      { name: "ginger", amount: "1 tbsp" },
      { name: "sesame oil", amount: "1 tbsp" }
    ],
    instructions: [
      "Slice beef thinly",
      "Blanch broccoli for 2 minutes",
      "Heat sesame oil in a wok",
      "Stir fry beef with garlic and ginger for 3 minutes",
      "Add broccoli, soy sauce, and oyster sauce",
      "Toss for 2 minutes",
      "Serve over rice"
    ],
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    calories: 420,
    protein: 36,
    carbs: 18,
    fat: 24,
    tags: ["dinner", "asian"],
    dietaryFlags: ["gluten-free"]
  },
  {
    id: "45",
    name: "Caprese Sandwich",
    ingredients: [
      { name: "ciabatta bread", amount: "1 loaf" },
      { name: "mozzarella cheese", amount: "150g" },
      { name: "tomatoes", amount: "2" },
      { name: "basil", amount: "1/4 cup" },
      { name: "balsamic glaze", amount: "2 tbsp" },
      { name: "olive oil", amount: "2 tbsp" }
    ],
    instructions: [
      "Slice ciabatta horizontally",
      "Drizzle olive oil on both sides",
      "Layer sliced mozzarella and tomato",
      "Add fresh basil leaves",
      "Drizzle with balsamic glaze",
      "Close sandwich and press lightly",
      "Cut into portions"
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    calories: 480,
    protein: 22,
    carbs: 48,
    fat: 24,
    tags: ["lunch", "italian"],
    dietaryFlags: ["vegetarian"]
  },
  {
    id: "46",
    name: "Chili",
    ingredients: [
      { name: "ground beef", amount: "400g" },
      { name: "kidney beans", amount: "2 cups" },
      { name: "tomatoes", amount: "1 can" },
      { name: "onion", amount: "1" },
      { name: "bell peppers", amount: "1" },
      { name: "chili powder", amount: "2 tbsp" },
      { name: "cumin", amount: "1 tsp" },
      { name: "garlic", amount: "3 cloves" }
    ],
    instructions: [
      "Brown ground beef in a large pot",
      "Add diced onion, peppers, and garlic",
      "Cook until soft, about 5 minutes",
      "Add tomatoes, beans, chili powder, and cumin",
      "Simmer for 30-40 minutes",
      "Season with salt and pepper"
    ],
    prepTime: 10,
    cookTime: 45,
    servings: 4,
    calories: 420,
    protein: 32,
    carbs: 38,
    fat: 16,
    tags: ["dinner", "comfort"],
    dietaryFlags: ["gluten-free"]
  },
  {
    id: "47",
    name: "Shrimp Fried Rice",
    ingredients: [
      { name: "shrimp", amount: "250g" },
      { name: "rice", amount: "2 cups cooked" },
      { name: "eggs", amount: "2" },
      { name: "peas", amount: "1/2 cup" },
      { name: "carrots", amount: "1" },
      { name: "soy sauce", amount: "3 tbsp" },
      { name: "sesame oil", amount: "1 tbsp" },
      { name: "garlic", amount: "2 cloves" }
    ],
    instructions: [
      "Cook shrimp in sesame oil until pink, set aside",
      "Scramble eggs and set aside",
      "Stir fry diced carrots and peas",
      "Add rice and soy sauce",
      "Add shrimp and eggs back in",
      "Toss everything together"
    ],
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    calories: 480,
    protein: 32,
    carbs: 58,
    fat: 12,
    tags: ["dinner", "asian", "seafood"],
    dietaryFlags: []
  },
  {
    id: "48",
    name: "Ratatouille",
    ingredients: [
      { name: "eggplant", amount: "1" },
      { name: "zucchini", amount: "2" },
      { name: "tomatoes", amount: "3" },
      { name: "bell peppers", amount: "2" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "4 cloves" },
      { name: "olive oil", amount: "4 tbsp" },
      { name: "thyme", amount: "1 tsp" }
    ],
    instructions: [
      "Slice all vegetables into thin rounds",
      "Sauté onion and garlic in olive oil",
      "Add tomatoes and cook until soft",
      "Spread tomato mixture in baking dish",
      "Arrange vegetable slices in alternating pattern",
      "Drizzle with olive oil, season with thyme, salt, and pepper",
      "Cover and bake at 375°F for 40 minutes"
    ],
    prepTime: 20,
    cookTime: 45,
    servings: 4,
    calories: 180,
    protein: 4,
    carbs: 22,
    fat: 10,
    tags: ["dinner", "healthy", "french"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  },
  {
    id: "49",
    name: "Pulled Pork Sandwich",
    ingredients: [
      { name: "pork shoulder", amount: "500g" },
      { name: "bbq sauce", amount: "1 cup" },
      { name: "burger buns", amount: "4" },
      { name: "coleslaw", amount: "1 cup" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "brown sugar", amount: "2 tbsp" }
    ],
    instructions: [
      "Season pork with salt, pepper, and brown sugar",
      "Slow cook with onion and garlic for 6-8 hours",
      "Shred pork with forks",
      "Mix with BBQ sauce",
      "Pile onto buns",
      "Top with coleslaw"
    ],
    prepTime: 15,
    cookTime: 480,
    servings: 4,
    calories: 580,
    protein: 42,
    carbs: 52,
    fat: 24,
    tags: ["dinner", "bbq"],
    dietaryFlags: []
  },
  {
    id: "50",
    name: "Vegetable Curry",
    ingredients: [
      { name: "cauliflower", amount: "2 cups" },
      { name: "potatoes", amount: "2" },
      { name: "peas", amount: "1 cup" },
      { name: "coconut milk", amount: "1 cup" },
      { name: "curry paste", amount: "2 tbsp" },
      { name: "onion", amount: "1" },
      { name: "garlic", amount: "3 cloves" },
      { name: "ginger", amount: "1 tbsp" }
    ],
    instructions: [
      "Sauté onion, garlic, and ginger",
      "Add curry paste and cook for 1 minute",
      "Add diced potatoes and cauliflower",
      "Pour in coconut milk",
      "Simmer for 20 minutes",
      "Add peas and cook for 5 more minutes",
      "Serve over rice"
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 3,
    calories: 320,
    protein: 8,
    carbs: 42,
    fat: 14,
    tags: ["dinner", "curry"],
    dietaryFlags: ["vegetarian", "vegan", "gluten-free"]
  }
];
