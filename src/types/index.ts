export type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

export type DietType = 'omnivore' | 'vegetarian' | 'vegan' | 'pescatarian' | 'keto' | 'paleo';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface UserProfile {
  lastPeriodStart: string; // ISO date string
  averageCycleLength: number; // days
  averagePeriodLength: number; // days
  dietType: DietType;
  allergies: string[]; // comma-separated allergies/intolerances
  cuisinePreferences: string[]; // preferred cuisines
  weeklyBudget: number; // budget per week
  preferredCookingTime: number; // minutes per meal
  numberOfPeople: number; // meals are for how many people
  ingredientExclusions: string[]; // ingredients to exclude
}

export interface Ingredient {
  name: string;
  quantity: string;
  unit?: string;
  section: 'produce' | 'dairy' | 'pantry' | 'frozen' | 'meat' | 'bakery';
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  prepTime: number; // minutes
  cuisine: string;
  dietaryType: DietType[];
  suitableCyclePhases: CyclePhase[];
  estimatedCost: number; // per serving
  mealType: MealType[];
  nutritionalFocus: string[]; // e.g., "iron-rich", "calcium", "magnesium"
}

export interface WeeklyMealPlan {
  [key: string]: { // day of week
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
  };
}

export interface GroceryItem {
  name: string;
  quantity: string;
  section: string;
  estimatedPrice?: number;
  fromFarmersMarket: boolean;
}

export interface GroceryList {
  items: GroceryItem[];
  estimatedTotal: number;
  sections: {
    [section: string]: GroceryItem[];
  };
}

export interface CycleInfo {
  currentPhase: CyclePhase;
  dayInCycle: number;
  daysUntilNextPeriod: number;
  nutritionalFocus: string[];
  recommendedFoods: string[];
}