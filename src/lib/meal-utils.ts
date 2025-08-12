import type { Meal, MealType, UserProfile, WeeklyMealPlan, CyclePhase } from '../types';
import { loadMealsFromCsv } from './csv-meals';

export function filterMealsByPreferences(
  availableMeals: Meal[],
  userProfile: UserProfile,
  currentPhase: CyclePhase,
  mealType: MealType
): Meal[] {
  return availableMeals.filter(meal => {
    // Check if meal type matches
    if (!meal.mealType.includes(mealType)) return false;

    // Check if suitable for current cycle phase
    if (!meal.suitableCyclePhases.includes(currentPhase)) return false;

    // Check dietary type compatibility
    if (!meal.dietaryType.includes(userProfile.dietType)) return false;

    // Check cooking time constraint
    if (meal.prepTime > userProfile.preferredCookingTime) return false;

    // Check for allergies/intolerances
    const hasAllergens = meal.ingredients.some(ingredient =>
      userProfile.allergies.some(allergy =>
        ingredient.name.toLowerCase().includes(allergy.toLowerCase())
      )
    );
    if (hasAllergens) return false;

    // Check for excluded ingredients
    const hasExcludedIngredients = meal.ingredients.some(ingredient =>
      userProfile.ingredientExclusions.some(exclusion =>
        ingredient.name.toLowerCase().includes(exclusion.toLowerCase())
      )
    );
    if (hasExcludedIngredients) return false;

    return true;
  });
}

export function generateWeeklyMealPlan(
  userProfile: UserProfile,
  currentPhase: CyclePhase
): WeeklyMealPlan {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealPlan: WeeklyMealPlan = {};

  // Get meals for each meal type
  const sourceMeals = currentDataSourceMeals();
  const breakfastOptions = getMealOptionsWithFallback(sourceMeals, userProfile, currentPhase, 'breakfast');
  const lunchOptions = getMealOptionsWithFallback(sourceMeals, userProfile, currentPhase, 'lunch');
  const dinnerOptions = getMealOptionsWithFallback(sourceMeals, userProfile, currentPhase, 'dinner');

  days.forEach(day => {
    mealPlan[day] = {
      breakfast: getRandomMeal(breakfastOptions),
      lunch: getRandomMeal(lunchOptions),
      dinner: getRandomMeal(dinnerOptions)
    };
  });

  return mealPlan;
}

function hasAllergensOrExclusions(meal: Meal, userProfile: UserProfile): boolean {
  const ingNames = meal.ingredients.map(i => i.name.toLowerCase());
  const hasAllergens = userProfile.allergies.some(a => {
    const t = a.toLowerCase().trim();
    if (!t) return false;
    return ingNames.some(n => n.includes(t));
  });
  if (hasAllergens) return true;

  const hasExclusions = userProfile.ingredientExclusions.some(e => {
    const t = e.toLowerCase().trim();
    if (!t) return false;
    return ingNames.some(n => n.includes(t));
  });
  return hasExclusions;
}

function baseOptionsForMealType(
  meals: Meal[],
  currentPhase: CyclePhase,
  mealType: MealType
): Meal[] {
  return meals.filter(m => m.mealType.includes(mealType) && m.suitableCyclePhases.includes(currentPhase));
}

function getMealOptionsWithFallback(
  meals: Meal[],
  userProfile: UserProfile,
  currentPhase: CyclePhase,
  mealType: MealType
): Meal[] {
  if (!meals.length) return [];
  const base = baseOptionsForMealType(meals, currentPhase, mealType);
  if (!base.length) return meals.filter(m => m.mealType.includes(mealType));

  // 1) Apply all constraints
  let opts = base
    .filter(m => m.dietaryType.includes(userProfile.dietType))
    .filter(m => !hasAllergensOrExclusions(m, userProfile))
    .filter(m => m.prepTime <= userProfile.preferredCookingTime);
  if (opts.length) return opts;

  // 2) Relax prep time
  opts = base
    .filter(m => m.dietaryType.includes(userProfile.dietType))
    .filter(m => !hasAllergensOrExclusions(m, userProfile));
  if (opts.length) return opts;

  // 3) Relax allergies/exclusions
  opts = base
    .filter(m => m.dietaryType.includes(userProfile.dietType))
    .filter(m => m.prepTime <= userProfile.preferredCookingTime);
  if (opts.length) return opts;

  // 4) Relax diet type (keep phase + mealType)
  opts = base
    .filter(m => !hasAllergensOrExclusions(m, userProfile))
    .filter(m => m.prepTime <= userProfile.preferredCookingTime);
  if (opts.length) return opts;

  // 5) As a last resort, allow base set (phase + mealType only)
  return base;
}

function getRandomMeal(mealOptions: Meal[]): Meal {
  if (mealOptions.length === 0) {
    // Fallback meal if no options match criteria
    return {
      id: 'fallback',
      name: 'Custom Meal',
      description: 'Please adjust your preferences or add more variety to your diet.',
      ingredients: [],
      prepTime: 15,
      cuisine: 'Various',
      dietaryType: ['omnivore'],
      suitableCyclePhases: ['menstrual', 'follicular', 'ovulatory', 'luteal'],
      estimatedCost: 5.00,
      mealType: ['breakfast', 'lunch', 'dinner'],
      nutritionalFocus: ['balanced']
    };
  }

  const randomIndex = Math.floor(Math.random() * mealOptions.length);
  return mealOptions[randomIndex];
}

export function calculateMealPlanCost(mealPlan: WeeklyMealPlan, numberOfPeople: number): number {
  let totalCost = 0;

  Object.values(mealPlan).forEach(dayMeals => {
    totalCost += dayMeals.breakfast.estimatedCost * numberOfPeople;
    totalCost += dayMeals.lunch.estimatedCost * numberOfPeople;
    totalCost += dayMeals.dinner.estimatedCost * numberOfPeople;
  });

  return totalCost;
}

export function getMealsByNutritionalFocus(
  focus: string[],
  mealType?: MealType
): Meal[] {
  return currentDataSourceMeals().filter(meal => {
    const matchesFocus = focus.some(nutrient =>
      meal.nutritionalFocus.some(mealNutrient =>
        mealNutrient.toLowerCase().includes(nutrient.toLowerCase())
      )
    );

    if (mealType) {
      return matchesFocus && meal.mealType.includes(mealType);
    }

    return matchesFocus;
  });
}

export function searchMealsByName(query: string): Meal[] {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return currentDataSourceMeals();

  return currentDataSourceMeals().filter(meal =>
    meal.name.toLowerCase().includes(searchTerm) ||
    meal.description.toLowerCase().includes(searchTerm) ||
    meal.cuisine.toLowerCase().includes(searchTerm) ||
    meal.nutritionalFocus.some(focus => focus.toLowerCase().includes(searchTerm))
  );
}

let cachedMeals: Meal[] | null = null;
let startedLoading = false;

function currentDataSourceMeals(): Meal[] {
  // best-effort async hydrate from CSV; fall back to cached if available, else empty until loaded
  if (!startedLoading) {
    startedLoading = true;
    loadMealsFromCsv()
      .then(m => { if (m.length) cachedMeals = m; })
      .catch(() => {/* ignore */});
  }
  return cachedMeals && cachedMeals.length ? cachedMeals : [];
}

export function setMealsDataSource(meals: Meal[]) {
  cachedMeals = meals;
}

export function getMealsDataSource(): Meal[] {
  return currentDataSourceMeals();
}

export function countDistinctMeals(plan: WeeklyMealPlan): number {
  const ids = new Set<string>();
  Object.values(plan).forEach(d => {
    ids.add(d.breakfast.id);
    ids.add(d.lunch.id);
    ids.add(d.dinner.id);
  });
  return ids.size;
}

export function countTargetedNutrients(plan: WeeklyMealPlan): number {
  const nutrients = new Set<string>();
  Object.values(plan).forEach(d => {
    d.breakfast.nutritionalFocus.forEach(n => nutrients.add(n.toLowerCase()));
    d.lunch.nutritionalFocus.forEach(n => nutrients.add(n.toLowerCase()));
    d.dinner.nutritionalFocus.forEach(n => nutrients.add(n.toLowerCase()));
  });
  return nutrients.size;
}
