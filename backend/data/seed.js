const seeds = [
  {
    id: "1",
    name: "Classic Spaghetti Carbonara",
    ingredients: [
      "400g spaghetti",
      "200g pancetta or guanciale",
      "4 large eggs",
      "100g Pecorino Romano, grated",
      "100g Parmesan, grated",
      "2 cloves garlic",
      "Salt and black pepper to taste"
    ],
    steps: [
      "Cook spaghetti in salted boiling water until al dente.",
      "Fry pancetta with garlic in a large pan until crispy, then discard garlic.",
      "Whisk eggs with grated Pecorino and Parmesan in a bowl.",
      "Reserve 1 cup of pasta water, then drain spaghetti.",
      "Remove pan from heat, add spaghetti to pancetta, toss well.",
      "Pour egg mixture over pasta, tossing quickly and adding pasta water gradually to form a creamy sauce.",
      "Season generously with black pepper and serve immediately."
    ],
    prepTime: 25
  },
  {
    id: "2",
    name: "Chicken Tikka Masala",
    ingredients: [
      "600g boneless chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tbsp tikka masala spice blend",
      "1 large onion, diced",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "3 cloves garlic, minced",
      "1 tbsp fresh ginger, grated",
      "2 tbsp vegetable oil",
      "Salt to taste",
      "Fresh cilantro to garnish"
    ],
    steps: [
      "Marinate chicken cubes in yogurt and 1 tbsp of spice blend for at least 30 minutes.",
      "Grill or broil marinated chicken until charred; set aside.",
      "Heat oil in a large pan, sauté onion until golden.",
      "Add garlic and ginger, cook for 2 minutes.",
      "Stir in remaining spice blend and cook for 1 minute.",
      "Add crushed tomatoes and simmer for 10 minutes.",
      "Stir in cream and grilled chicken; simmer 10 more minutes.",
      "Season with salt, garnish with cilantro, and serve with basmati rice or naan."
    ],
    prepTime: 50
  },
  {
    id: "3",
    name: "Avocado Toast with Poached Eggs",
    ingredients: [
      "2 thick slices sourdough bread",
      "2 ripe avocados",
      "2 fresh eggs",
      "1 tbsp white vinegar",
      "1 lemon, juiced",
      "Red pepper flakes",
      "Salt and pepper to taste",
      "Fresh chives, chopped"
    ],
    steps: [
      "Toast sourdough slices until golden and crisp.",
      "Halve avocados, remove pits, scoop flesh into a bowl.",
      "Mash avocado with lemon juice, salt, and pepper.",
      "Bring a pot of water to a gentle simmer, add vinegar.",
      "Crack eggs individually into small cups, slide into simmering water, poach 3–4 minutes.",
      "Spread mashed avocado generously on toast.",
      "Top each slice with a poached egg.",
      "Sprinkle with red pepper flakes, chives, salt, and pepper."
    ],
    prepTime: 15
  },
  {
    id: "4",
    name: "Classic Beef Burger",
    ingredients: [
      "500g ground beef (80/20)",
      "4 brioche burger buns",
      "4 slices cheddar cheese",
      "1 large tomato, sliced",
      "1 head lettuce",
      "1 red onion, thinly sliced",
      "4 tbsp mayonnaise",
      "2 tbsp ketchup",
      "1 tbsp mustard",
      "Salt and pepper to taste"
    ],
    steps: [
      "Divide ground beef into 4 equal balls, flatten into patties about 1cm thick.",
      "Season both sides generously with salt and pepper.",
      "Heat a cast-iron skillet or grill to high heat.",
      "Cook patties 3–4 minutes per side for medium doneness.",
      "Place cheese on patties during last minute of cooking.",
      "Toast burger buns lightly on the grill.",
      "Mix mayo, ketchup, and mustard for burger sauce.",
      "Assemble burgers: sauce on bun, lettuce, tomato, onion, patty, top bun."
    ],
    prepTime: 20
  },
  {
    id: "5",
    name: "Vegetable Stir-Fry with Tofu",
    ingredients: [
      "400g firm tofu, pressed and cubed",
      "2 cups broccoli florets",
      "1 red bell pepper, sliced",
      "1 yellow bell pepper, sliced",
      "1 cup snap peas",
      "3 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 tbsp fresh ginger, grated",
      "3 cloves garlic, minced",
      "2 tbsp vegetable oil",
      "1 tsp cornstarch mixed with 2 tbsp water",
      "Sesame seeds to garnish"
    ],
    steps: [
      "Press tofu for 20 minutes, then cube and pat dry.",
      "Heat vegetable oil in a wok over high heat; fry tofu until golden on all sides; remove.",
      "Add a little more oil, stir-fry garlic and ginger for 30 seconds.",
      "Add broccoli and bell peppers; stir-fry 3 minutes.",
      "Add snap peas; stir-fry 1 more minute.",
      "Return tofu to wok; pour soy sauce and sesame oil over everything.",
      "Stir in cornstarch slurry and toss until sauce thickens.",
      "Garnish with sesame seeds and serve with steamed rice."
    ],
    prepTime: 30
  },
  {
    id: "6",
    name: "French Onion Soup",
    ingredients: [
      "1kg yellow onions, thinly sliced",
      "4 tbsp unsalted butter",
      "1 tbsp olive oil",
      "1 tsp sugar",
      "2 cloves garlic, minced",
      "250ml dry white wine",
      "1.5L beef broth",
      "1 bay leaf",
      "1 tsp fresh thyme",
      "4 slices baguette",
      "150g Gruyère cheese, grated",
      "Salt and pepper to taste"
    ],
    steps: [
      "Melt butter and olive oil in a large heavy pot over medium heat.",
      "Add onions, sugar, and a pinch of salt; cook slowly for 45 minutes, stirring often, until deeply caramelized.",
      "Add garlic and cook 2 more minutes.",
      "Pour in white wine; scrape the bottom to deglaze.",
      "Add broth, bay leaf, and thyme; simmer 20 minutes.",
      "Season with salt and pepper; remove bay leaf.",
      "Preheat broiler. Ladle soup into oven-safe bowls.",
      "Top each bowl with a baguette slice and a generous layer of Gruyère.",
      "Broil until cheese is bubbling and golden."
    ],
    prepTime: 75
  },
  {
    id: "7",
    name: "Banana Pancakes",
    ingredients: [
      "2 ripe bananas",
      "2 large eggs",
      "1 cup all-purpose flour",
      "1 cup milk",
      "1 tbsp sugar",
      "1 tsp baking powder",
      "1/2 tsp vanilla extract",
      "Pinch of salt",
      "Butter for frying",
      "Maple syrup and fresh berries to serve"
    ],
    steps: [
      "Mash bananas in a large bowl until smooth.",
      "Whisk in eggs, milk, sugar, and vanilla extract.",
      "Sift in flour, baking powder, and salt; stir until just combined (small lumps are fine).",
      "Heat a non-stick pan over medium heat; melt a small knob of butter.",
      "Pour 1/4 cup batter per pancake; cook until bubbles form on surface, about 2–3 minutes.",
      "Flip and cook 1–2 more minutes until golden.",
      "Serve stacked with maple syrup and fresh berries."
    ],
    prepTime: 20
  },
  {
    id: "8",
    name: "Lemon Herb Roasted Salmon",
    ingredients: [
      "4 salmon fillets (about 180g each)",
      "2 lemons (1 juiced, 1 sliced)",
      "3 cloves garlic, minced",
      "2 tbsp olive oil",
      "1 tbsp fresh dill, chopped",
      "1 tbsp fresh parsley, chopped",
      "Salt and black pepper to taste",
      "Capers (optional, for serving)"
    ],
    steps: [
      "Preheat oven to 200°C (400°F).",
      "Line a baking sheet with parchment paper.",
      "Mix olive oil, garlic, lemon juice, dill, and parsley in a small bowl.",
      "Place salmon fillets on baking sheet; season with salt and pepper.",
      "Spoon herb mixture over each fillet.",
      "Top with lemon slices.",
      "Roast for 12–15 minutes until salmon flakes easily with a fork.",
      "Serve immediately with capers and roasted vegetables."
    ],
    prepTime: 20
  },
  {
    id: "9",
    name: "Margherita Pizza",
    ingredients: [
      "250g pizza dough (store-bought or homemade)",
      "1/2 cup tomato passata",
      "200g fresh mozzarella, torn",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "1 clove garlic, halved",
      "Salt and pepper to taste"
    ],
    steps: [
      "Preheat oven (and pizza stone if available) to 250°C (480°F) for at least 30 minutes.",
      "Stretch or roll dough on a lightly floured surface into a thin round.",
      "Rub dough surface with the cut garlic clove; brush with 1 tbsp olive oil.",
      "Spread tomato passata evenly, leaving a 2cm border.",
      "Scatter mozzarella pieces evenly over sauce.",
      "Season with salt and a little pepper.",
      "Bake for 8–10 minutes until crust is golden and cheese bubbles.",
      "Remove from oven, top with fresh basil and a drizzle of olive oil, serve immediately."
    ],
    prepTime: 45
  },
  {
    id: "10",
    name: "Classic Caesar Salad",
    ingredients: [
      "2 large romaine lettuce hearts, chopped",
      "1/2 cup Parmesan, freshly grated",
      "1 cup croutons",
      "3 tbsp Caesar dressing",
      "1 lemon wedge",
      "Freshly ground black pepper"
    ],
    steps: [
      "Wash and thoroughly dry romaine lettuce leaves; chop into bite-sized pieces.",
      "Make or use store-bought Caesar dressing.",
      "In a large bowl, toss lettuce with dressing until evenly coated.",
      "Add croutons and half the Parmesan; toss again gently.",
      "Transfer to serving plates.",
      "Top with remaining Parmesan, a squeeze of lemon, and freshly ground black pepper.",
      "Serve immediately."
    ],
    prepTime: 10
  }
];

module.exports = seeds;
