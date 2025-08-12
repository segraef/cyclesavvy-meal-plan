import type { Meal } from '../types';

export const meals: Meal[] = [
  // Menstrual Phase Meals (Days 1-5) - Focus on iron, magnesium, omega-3s
  {
    id: 'iron-oats',
    name: 'Iron-Rich Berry Oatmeal',
    description: 'Warming oatmeal with blackberries, pumpkin seeds, and a drizzle of molasses for iron support during menstruation.',
    ingredients: [
      { name: 'Rolled oats', quantity: '1 cup', section: 'pantry' },
      { name: 'Blackberries', quantity: '1/2 cup', section: 'produce' },
      { name: 'Pumpkin seeds', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Molasses', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Almond milk', quantity: '1 cup', section: 'dairy' },
      { name: 'Cinnamon', quantity: '1 tsp', section: 'pantry' }
    ],
    prepTime: 10,
    cuisine: 'American',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['menstrual', 'follicular'],
    estimatedCost: 3.50,
    mealType: ['breakfast'],
    nutritionalFocus: ['iron-rich', 'magnesium', 'antioxidants']
  },
  {
    id: 'salmon-quinoa',
    name: 'Omega-3 Salmon Quinoa Bowl',
    description: 'Anti-inflammatory salmon with quinoa, spinach, and avocado to support menstrual comfort.',
    ingredients: [
      { name: 'Salmon fillet', quantity: '6 oz', section: 'meat' },
      { name: 'Quinoa', quantity: '1/2 cup dry', section: 'pantry' },
      { name: 'Baby spinach', quantity: '2 cups', section: 'produce' },
      { name: 'Avocado', quantity: '1/2 medium', section: 'produce' },
      { name: 'Lemon', quantity: '1/2 whole', section: 'produce' },
      { name: 'Olive oil', quantity: '2 tbsp', section: 'pantry' }
    ],
    prepTime: 25,
    cuisine: 'Mediterranean',
    dietaryType: ['pescatarian', 'omnivore'],
    suitableCyclePhases: ['menstrual', 'luteal'],
    estimatedCost: 12.00,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['omega-3', 'iron-rich', 'protein']
  },
  {
    id: 'dark-chocolate-smoothie',
    name: 'Magnesium-Rich Chocolate Smoothie',
    description: 'Creamy smoothie with dark chocolate, banana, and almond butter for magnesium and mood support.',
    ingredients: [
      { name: 'Dark chocolate powder', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Banana', quantity: '1 large', section: 'produce' },
      { name: 'Almond butter', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Almond milk', quantity: '1 cup', section: 'dairy' },
      { name: 'Spinach', quantity: '1 cup', section: 'produce' },
      { name: 'Chia seeds', quantity: '1 tbsp', section: 'pantry' }
    ],
    prepTime: 5,
    cuisine: 'American',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['menstrual', 'luteal'],
    estimatedCost: 4.00,
    mealType: ['breakfast'],
    nutritionalFocus: ['magnesium', 'antioxidants', 'healthy-fats']
  },

  // Follicular Phase Meals (Days 1-13) - Focus on fresh foods, lean proteins
  {
    id: 'spring-salad',
    name: 'Fresh Spring Greens Salad',
    description: 'Light and energizing salad with mixed greens, cucumber, and grilled chicken for the follicular phase.',
    ingredients: [
      { name: 'Mixed greens', quantity: '3 cups', section: 'produce' },
      { name: 'Chicken breast', quantity: '4 oz', section: 'meat' },
      { name: 'Cucumber', quantity: '1 medium', section: 'produce' },
      { name: 'Cherry tomatoes', quantity: '1 cup', section: 'produce' },
      { name: 'Feta cheese', quantity: '1/4 cup', section: 'dairy' },
      { name: 'Olive oil', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Lemon juice', quantity: '1 tbsp', section: 'produce' }
    ],
    prepTime: 15,
    cuisine: 'Mediterranean',
    dietaryType: ['omnivore'],
    suitableCyclePhases: ['follicular', 'ovulatory'],
    estimatedCost: 8.50,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['protein', 'vitamin-c', 'folate']
  },
  {
    id: 'green-smoothie-bowl',
    name: 'Energizing Green Smoothie Bowl',
    description: 'Refreshing smoothie bowl with kiwi, spinach, and coconut for natural energy during follicular phase.',
    ingredients: [
      { name: 'Kiwi', quantity: '2 medium', section: 'produce' },
      { name: 'Spinach', quantity: '2 cups', section: 'produce' },
      { name: 'Coconut milk', quantity: '1/2 cup', section: 'dairy' },
      { name: 'Granola', quantity: '1/4 cup', section: 'pantry' },
      { name: 'Chia seeds', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Mint leaves', quantity: '5 leaves', section: 'produce' }
    ],
    prepTime: 8,
    cuisine: 'Tropical',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['follicular'],
    estimatedCost: 5.00,
    mealType: ['breakfast'],
    nutritionalFocus: ['vitamin-c', 'folate', 'fiber']
  },

  // Ovulatory Phase Meals (Days 14-16) - Focus on antioxidants, healthy fats
  {
    id: 'antioxidant-berry-bowl',
    name: 'Antioxidant Berry Power Bowl',
    description: 'Vibrant bowl with mixed berries, nuts, and seeds to support peak fertility during ovulation.',
    ingredients: [
      { name: 'Mixed berries', quantity: '1.5 cups', section: 'produce' },
      { name: 'Greek yogurt', quantity: '1 cup', section: 'dairy' },
      { name: 'Walnuts', quantity: '1/4 cup', section: 'pantry' },
      { name: 'Flax seeds', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Honey', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Granola', quantity: '1/4 cup', section: 'pantry' }
    ],
    prepTime: 5,
    cuisine: 'American',
    dietaryType: ['vegetarian'],
    suitableCyclePhases: ['ovulatory', 'follicular'],
    estimatedCost: 6.50,
    mealType: ['breakfast'],
    nutritionalFocus: ['antioxidants', 'healthy-fats', 'protein']
  },
  {
    id: 'avocado-toast-deluxe',
    name: 'Fertility-Supporting Avocado Toast',
    description: 'Nutrient-dense avocado toast with hemp seeds and microgreens for ovulatory phase support.',
    ingredients: [
      { name: 'Sourdough bread', quantity: '2 slices', section: 'bakery' },
      { name: 'Avocado', quantity: '1 large', section: 'produce' },
      { name: 'Hemp seeds', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Microgreens', quantity: '1/2 cup', section: 'produce' },
      { name: 'Lime', quantity: '1/2 whole', section: 'produce' },
      { name: 'Sea salt', quantity: '1 pinch', section: 'pantry' }
    ],
    prepTime: 8,
    cuisine: 'Modern',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['ovulatory', 'follicular'],
    estimatedCost: 7.00,
    mealType: ['breakfast', 'lunch'],
    nutritionalFocus: ['healthy-fats', 'folate', 'vitamin-e']
  },

  // Luteal Phase Meals (Days 17-28) - Focus on complex carbs, B vitamins, magnesium
  {
    id: 'sweet-potato-lentil-curry',
    name: 'Comforting Sweet Potato Lentil Curry',
    description: 'Warming curry with sweet potatoes and lentils, rich in B vitamins for PMS support.',
    ingredients: [
      { name: 'Sweet potatoes', quantity: '2 large', section: 'produce' },
      { name: 'Red lentils', quantity: '1 cup dry', section: 'pantry' },
      { name: 'Coconut milk', quantity: '1 can', section: 'pantry' },
      { name: 'Curry powder', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Onion', quantity: '1 medium', section: 'produce' },
      { name: 'Garlic', quantity: '3 cloves', section: 'produce' },
      { name: 'Ginger', quantity: '1 inch', section: 'produce' }
    ],
    prepTime: 35,
    cuisine: 'Indian',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['luteal', 'menstrual'],
    estimatedCost: 8.00,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['complex-carbs', 'b-vitamins', 'fiber']
  },
  {
    id: 'quinoa-stuffed-peppers',
    name: 'B-Vitamin Rich Quinoa Stuffed Peppers',
    description: 'Colorful bell peppers stuffed with quinoa, black beans, and vegetables for luteal phase nourishment.',
    ingredients: [
      { name: 'Bell peppers', quantity: '4 large', section: 'produce' },
      { name: 'Quinoa', quantity: '1 cup dry', section: 'pantry' },
      { name: 'Black beans', quantity: '1 can', section: 'pantry' },
      { name: 'Corn', quantity: '1 cup', section: 'frozen' },
      { name: 'Cheese', quantity: '1/2 cup', section: 'dairy' },
      { name: 'Cilantro', quantity: '1/4 cup', section: 'produce' }
    ],
    prepTime: 45,
    cuisine: 'Mexican',
    dietaryType: ['vegetarian'],
    suitableCyclePhases: ['luteal', 'follicular'],
    estimatedCost: 10.00,
    mealType: ['dinner'],
    nutritionalFocus: ['complex-carbs', 'protein', 'b-vitamins']
  },

  // Additional versatile meals
  {
    id: 'mediterranean-chicken',
    name: 'Mediterranean Herb Chicken',
    description: 'Lean protein with herbs, olives, and vegetables suitable for multiple cycle phases.',
    ingredients: [
      { name: 'Chicken thighs', quantity: '6 pieces', section: 'meat' },
      { name: 'Zucchini', quantity: '2 medium', section: 'produce' },
      { name: 'Olives', quantity: '1/2 cup', section: 'pantry' },
      { name: 'Oregano', quantity: '2 tsp', section: 'pantry' },
      { name: 'Lemon', quantity: '1 whole', section: 'produce' },
      { name: 'Olive oil', quantity: '3 tbsp', section: 'pantry' }
    ],
    prepTime: 30,
    cuisine: 'Mediterranean',
    dietaryType: ['omnivore'],
    suitableCyclePhases: ['follicular', 'ovulatory', 'luteal'],
    estimatedCost: 11.00,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['protein', 'healthy-fats', 'herbs']
  },
  {
    id: 'chia-pudding',
    name: 'Omega-3 Chia Pudding',
    description: 'Make-ahead chia pudding with berries and nuts, perfect for busy mornings.',
    ingredients: [
      { name: 'Chia seeds', quantity: '1/4 cup', section: 'pantry' },
      { name: 'Almond milk', quantity: '1 cup', section: 'dairy' },
      { name: 'Vanilla extract', quantity: '1 tsp', section: 'pantry' },
      { name: 'Maple syrup', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Blueberries', quantity: '1/2 cup', section: 'produce' },
      { name: 'Almonds', quantity: '2 tbsp', section: 'pantry' }
    ],
    prepTime: 5,
    cuisine: 'Modern',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['menstrual', 'follicular', 'ovulatory', 'luteal'],
    estimatedCost: 4.50,
    mealType: ['breakfast'],
    nutritionalFocus: ['omega-3', 'fiber', 'antioxidants']
  },
  {
    id: 'veggie-stir-fry',
    name: 'Rainbow Vegetable Stir-Fry',
    description: 'Colorful vegetable medley with tofu or tempeh, adaptable to any cycle phase.',
    ingredients: [
      { name: 'Broccoli', quantity: '2 cups', section: 'produce' },
      { name: 'Bell peppers', quantity: '2 medium', section: 'produce' },
      { name: 'Carrots', quantity: '2 large', section: 'produce' },
      { name: 'Tofu', quantity: '8 oz', section: 'dairy' },
      { name: 'Soy sauce', quantity: '3 tbsp', section: 'pantry' },
      { name: 'Sesame oil', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Brown rice', quantity: '1 cup dry', section: 'pantry' }
    ],
    prepTime: 20,
    cuisine: 'Asian',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['follicular', 'ovulatory', 'luteal'],
    estimatedCost: 7.50,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['vitamin-c', 'protein', 'fiber']
  },
  {
    id: 'turkey-sweet-potato-hash',
    name: 'Protein-Rich Turkey Sweet Potato Hash',
    description: 'Hearty hash with ground turkey and sweet potatoes, perfect for sustained energy.',
    ingredients: [
      { name: 'Ground turkey', quantity: '1 lb', section: 'meat' },
      { name: 'Sweet potatoes', quantity: '3 medium', section: 'produce' },
      { name: 'Onion', quantity: '1 large', section: 'produce' },
      { name: 'Bell pepper', quantity: '1 medium', section: 'produce' },
      { name: 'Eggs', quantity: '4 large', section: 'dairy' },
      { name: 'Paprika', quantity: '1 tsp', section: 'pantry' }
    ],
    prepTime: 25,
    cuisine: 'American',
    dietaryType: ['omnivore'],
    suitableCyclePhases: ['luteal', 'menstrual', 'follicular'],
    estimatedCost: 9.50,
    mealType: ['breakfast', 'lunch', 'dinner'],
    nutritionalFocus: ['protein', 'complex-carbs', 'iron-rich']
  },
  {
    id: 'lentil-soup',
    name: 'Iron-Rich Lentil Soup',
    description: 'Warming soup with lentils, vegetables, and herbs - perfect comfort food.',
    ingredients: [
      { name: 'Green lentils', quantity: '1.5 cups dry', section: 'pantry' },
      { name: 'Carrots', quantity: '3 large', section: 'produce' },
      { name: 'Celery', quantity: '3 stalks', section: 'produce' },
      { name: 'Onion', quantity: '1 large', section: 'produce' },
      { name: 'Vegetable broth', quantity: '6 cups', section: 'pantry' },
      { name: 'Bay leaves', quantity: '2 leaves', section: 'pantry' },
      { name: 'Thyme', quantity: '1 tsp', section: 'pantry' }
    ],
    prepTime: 40,
    cuisine: 'Mediterranean',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['menstrual', 'luteal'],
    estimatedCost: 6.00,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['iron-rich', 'protein', 'fiber']
  },
  {
    id: 'greek-yogurt-parfait',
    name: 'Calcium-Rich Greek Yogurt Parfait',
    description: 'Layered parfait with Greek yogurt, berries, and granola for bone health support.',
    ingredients: [
      { name: 'Greek yogurt', quantity: '1.5 cups', section: 'dairy' },
      { name: 'Granola', quantity: '1/2 cup', section: 'pantry' },
      { name: 'Mixed berries', quantity: '1 cup', section: 'produce' },
      { name: 'Honey', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Vanilla extract', quantity: '1/2 tsp', section: 'pantry' }
    ],
    prepTime: 5,
    cuisine: 'Greek',
    dietaryType: ['vegetarian'],
    suitableCyclePhases: ['follicular', 'ovulatory', 'luteal'],
    estimatedCost: 5.50,
    mealType: ['breakfast'],
    nutritionalFocus: ['calcium', 'protein', 'antioxidants']
  },
  {
    id: 'kale-caesar-salad',
    name: 'Nutrient-Dense Kale Caesar Salad',
    description: 'Massaged kale caesar with parmesan and hemp seeds for extra nutrition.',
    ingredients: [
      { name: 'Kale', quantity: '6 cups', section: 'produce' },
      { name: 'Parmesan cheese', quantity: '1/2 cup', section: 'dairy' },
      { name: 'Hemp seeds', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Lemon', quantity: '1 whole', section: 'produce' },
      { name: 'Olive oil', quantity: '3 tbsp', section: 'pantry' },
      { name: 'Garlic', quantity: '2 cloves', section: 'produce' }
    ],
    prepTime: 10,
    cuisine: 'Modern',
    dietaryType: ['vegetarian'],
    suitableCyclePhases: ['follicular', 'ovulatory'],
    estimatedCost: 6.50,
    mealType: ['lunch'],
    nutritionalFocus: ['vitamin-k', 'calcium', 'healthy-fats']
  },
  {
    id: 'coconut-curry-bowl',
    name: 'Warming Coconut Curry Bowl',
    description: 'Creamy coconut curry with vegetables and chickpeas, served over rice.',
    ingredients: [
      { name: 'Chickpeas', quantity: '2 cans', section: 'pantry' },
      { name: 'Coconut milk', quantity: '1 can', section: 'pantry' },
      { name: 'Cauliflower', quantity: '1 head', section: 'produce' },
      { name: 'Spinach', quantity: '2 cups', section: 'produce' },
      { name: 'Curry paste', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Brown rice', quantity: '1 cup dry', section: 'pantry' }
    ],
    prepTime: 25,
    cuisine: 'Thai',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['luteal', 'menstrual'],
    estimatedCost: 7.00,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['protein', 'fiber', 'iron-rich']
  },
  {
    id: 'quinoa-breakfast-bowl',
    name: 'Energizing Quinoa Breakfast Bowl',
    description: 'Protein-packed breakfast quinoa with nuts, seeds, and fruit.',
    ingredients: [
      { name: 'Quinoa', quantity: '1/2 cup dry', section: 'pantry' },
      { name: 'Almond milk', quantity: '1 cup', section: 'dairy' },
      { name: 'Apple', quantity: '1 medium', section: 'produce' },
      { name: 'Walnuts', quantity: '1/4 cup', section: 'pantry' },
      { name: 'Cinnamon', quantity: '1 tsp', section: 'pantry' },
      { name: 'Maple syrup', quantity: '1 tbsp', section: 'pantry' }
    ],
    prepTime: 15,
    cuisine: 'American',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['follicular', 'ovulatory', 'luteal'],
    estimatedCost: 4.00,
    mealType: ['breakfast'],
    nutritionalFocus: ['protein', 'complex-carbs', 'healthy-fats']
  },
  {
    id: 'salmon-avocado-bowl',
    name: 'Omega-Rich Salmon Avocado Bowl',
    description: 'Fresh salmon with avocado, cucumber, and edamame for healthy fats.',
    ingredients: [
      { name: 'Salmon fillet', quantity: '6 oz', section: 'meat' },
      { name: 'Avocado', quantity: '1 large', section: 'produce' },
      { name: 'Cucumber', quantity: '1 medium', section: 'produce' },
      { name: 'Edamame', quantity: '1/2 cup', section: 'frozen' },
      { name: 'Brown rice', quantity: '1/2 cup cooked', section: 'pantry' },
      { name: 'Sesame seeds', quantity: '1 tbsp', section: 'pantry' }
    ],
    prepTime: 15,
    cuisine: 'Japanese',
    dietaryType: ['pescatarian', 'omnivore'],
    suitableCyclePhases: ['ovulatory', 'luteal'],
    estimatedCost: 13.00,
    mealType: ['lunch', 'dinner'],
    nutritionalFocus: ['omega-3', 'healthy-fats', 'protein']
  },
  {
    id: 'chickpea-salad-sandwich',
    name: 'Protein-Packed Chickpea Salad Sandwich',
    description: 'Plant-based protein sandwich with mashed chickpeas, vegetables, and herbs.',
    ingredients: [
      { name: 'Chickpeas', quantity: '1 can', section: 'pantry' },
      { name: 'Celery', quantity: '2 stalks', section: 'produce' },
      { name: 'Red onion', quantity: '1/4 medium', section: 'produce' },
      { name: 'Whole grain bread', quantity: '4 slices', section: 'bakery' },
      { name: 'Lemon', quantity: '1/2 whole', section: 'produce' },
      { name: 'Tahini', quantity: '2 tbsp', section: 'pantry' }
    ],
    prepTime: 10,
    cuisine: 'Mediterranean',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['follicular', 'ovulatory', 'luteal'],
    estimatedCost: 5.00,
    mealType: ['lunch'],
    nutritionalFocus: ['protein', 'fiber', 'healthy-fats']
  },
  {
    id: 'berry-spinach-smoothie',
    name: 'Antioxidant Berry Spinach Smoothie',
    description: 'Nutrient-dense smoothie with berries, spinach, and protein powder.',
    ingredients: [
      { name: 'Mixed berries', quantity: '1 cup', section: 'frozen' },
      { name: 'Spinach', quantity: '2 cups', section: 'produce' },
      { name: 'Protein powder', quantity: '1 scoop', section: 'pantry' },
      { name: 'Almond butter', quantity: '1 tbsp', section: 'pantry' },
      { name: 'Almond milk', quantity: '1.5 cups', section: 'dairy' },
      { name: 'Flax seeds', quantity: '1 tbsp', section: 'pantry' }
    ],
    prepTime: 3,
    cuisine: 'Modern',
    dietaryType: ['vegetarian', 'vegan'],
    suitableCyclePhases: ['menstrual', 'follicular', 'ovulatory', 'luteal'],
    estimatedCost: 6.00,
    mealType: ['breakfast'],
    nutritionalFocus: ['antioxidants', 'protein', 'omega-3']
  },
  {
    id: 'mushroom-barley-risotto',
    name: 'Comforting Mushroom Barley Risotto',
    description: 'Creamy barley risotto with mushrooms, perfect for luteal phase comfort.',
    ingredients: [
      { name: 'Pearl barley', quantity: '1 cup', section: 'pantry' },
      { name: 'Mixed mushrooms', quantity: '2 cups', section: 'produce' },
      { name: 'Vegetable broth', quantity: '4 cups', section: 'pantry' },
      { name: 'Parmesan cheese', quantity: '1/2 cup', section: 'dairy' },
      { name: 'White wine', quantity: '1/2 cup', section: 'pantry' },
      { name: 'Thyme', quantity: '1 tsp', section: 'pantry' }
    ],
    prepTime: 35,
    cuisine: 'Italian',
    dietaryType: ['vegetarian'],
    suitableCyclePhases: ['luteal', 'menstrual'],
    estimatedCost: 8.50,
    mealType: ['dinner'],
    nutritionalFocus: ['complex-carbs', 'b-vitamins', 'fiber']
  },
  {
    id: 'turkey-veggie-wrap',
    name: 'Lean Turkey Veggie Wrap',
    description: 'Light and fresh wrap with turkey, vegetables, and hummus.',
    ingredients: [
      { name: 'Turkey slices', quantity: '4 oz', section: 'meat' },
      { name: 'Whole wheat tortilla', quantity: '1 large', section: 'bakery' },
      { name: 'Hummus', quantity: '3 tbsp', section: 'dairy' },
      { name: 'Lettuce', quantity: '2 cups', section: 'produce' },
      { name: 'Tomato', quantity: '1 medium', section: 'produce' },
      { name: 'Cucumber', quantity: '1/2 medium', section: 'produce' }
    ],
    prepTime: 8,
    cuisine: 'Mediterranean',
    dietaryType: ['omnivore'],
    suitableCyclePhases: ['follicular', 'ovulatory'],
    estimatedCost: 6.50,
    mealType: ['lunch'],
    nutritionalFocus: ['protein', 'fiber', 'vitamin-c']
  },
  {
    id: 'miso-ginger-salmon',
    name: 'Healing Miso Ginger Salmon',
    description: 'Anti-inflammatory salmon with miso glaze and steamed vegetables.',
    ingredients: [
      { name: 'Salmon fillet', quantity: '6 oz', section: 'meat' },
      { name: 'Miso paste', quantity: '2 tbsp', section: 'pantry' },
      { name: 'Fresh ginger', quantity: '1 inch', section: 'produce' },
      { name: 'Broccoli', quantity: '2 cups', section: 'produce' },
      { name: 'Brown rice', quantity: '1/2 cup dry', section: 'pantry' },
      { name: 'Sesame oil', quantity: '1 tsp', section: 'pantry' }
    ],
    prepTime: 20,
    cuisine: 'Japanese',
    dietaryType: ['pescatarian', 'omnivore'],
    suitableCyclePhases: ['menstrual', 'luteal'],
    estimatedCost: 14.00,
    mealType: ['dinner'],
    nutritionalFocus: ['omega-3', 'anti-inflammatory', 'protein']
  }
];