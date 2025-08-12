import type { WeeklyMealPlan, GroceryList, GroceryItem, Ingredient } from '../types';

export function generateGroceryList(
  mealPlan: WeeklyMealPlan,
  numberOfPeople: number,
  farmersMarketToggle: boolean = false
): GroceryList {
  const ingredientMap = new Map<string, { quantity: number; section: string; unit?: string }>();
  
  // Collect all ingredients from the meal plan
  Object.values(mealPlan).forEach(dayMeals => {
    [dayMeals.breakfast, dayMeals.lunch, dayMeals.dinner].forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const key = ingredient.name.toLowerCase();
        const quantity = parseQuantity(ingredient.quantity) * numberOfPeople;
        
        if (ingredientMap.has(key)) {
          const existing = ingredientMap.get(key)!;
          existing.quantity += quantity;
        } else {
          ingredientMap.set(key, {
            quantity,
            section: ingredient.section,
            unit: ingredient.unit
          });
        }
      });
    });
  });
  
  // Convert to grocery items
  const items: GroceryItem[] = Array.from(ingredientMap.entries()).map(([name, details]) => {
    const isProduceItem = details.section === 'produce';
    
    return {
      name: formatIngredientName(name),
      quantity: formatQuantity(details.quantity, details.unit),
      section: details.section,
      estimatedPrice: estimatePrice(name, details.quantity),
      fromFarmersMarket: farmersMarketToggle && isProduceItem
    };
  });
  
  // Group by section
  const sections: { [section: string]: GroceryItem[] } = {};
  items.forEach(item => {
    if (!sections[item.section]) {
      sections[item.section] = [];
    }
    sections[item.section].push(item);
  });
  
  // Sort sections in logical shopping order
  const sectionOrder = ['produce', 'dairy', 'meat', 'frozen', 'pantry', 'bakery'];
  const sortedSections: { [section: string]: GroceryItem[] } = {};
  sectionOrder.forEach(section => {
    if (sections[section]) {
      sortedSections[section] = sections[section].sort((a, b) => a.name.localeCompare(b.name));
    }
  });
  
  // Calculate estimated total
  const estimatedTotal = items.reduce((total, item) => {
    return total + (item.estimatedPrice || 0);
  }, 0);
  
  return {
    items,
    estimatedTotal,
    sections: sortedSections
  };
}

function parseQuantity(quantityString: string): number {
  // Extract numeric value from quantity string
  const match = quantityString.match(/^(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 1;
}

function formatQuantity(quantity: number, unit?: string): string {
  // Round to reasonable precision
  const rounded = Math.round(quantity * 100) / 100;
  
  if (unit) {
    return `${rounded} ${unit}`;
  }
  
  // For whole numbers, don't show decimal
  if (rounded === Math.floor(rounded)) {
    return rounded.toString();
  }
  
  return rounded.toString();
}

function formatIngredientName(name: string): string {
  // Capitalize first letter of each word
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function estimatePrice(ingredientName: string, quantity: number): number {
  // Mock pricing data based on ingredient type
  const pricePerUnit: { [key: string]: number } = {
    // Produce (per item or bunch)
    'avocado': 1.50,
    'banana': 0.30,
    'apple': 0.80,
    'lemon': 0.50,
    'lime': 0.40,
    'onion': 0.60,
    'garlic': 0.15,
    'ginger': 2.00,
    'spinach': 3.00,
    'kale': 2.50,
    'broccoli': 2.00,
    'carrots': 1.50,
    'bell pepper': 1.20,
    'cucumber': 1.00,
    'tomato': 0.80,
    'sweet potato': 1.20,
    'mixed greens': 4.00,
    'berries': 4.50,
    'blueberries': 4.00,
    'blackberries': 5.00,
    
    // Pantry items (per package/container)
    'quinoa': 8.00,
    'brown rice': 3.50,
    'oats': 4.00,
    'lentils': 3.00,
    'chickpeas': 1.50,
    'black beans': 1.50,
    'olive oil': 8.00,
    'coconut milk': 2.50,
    'almond milk': 3.50,
    'chia seeds': 12.00,
    'flax seeds': 8.00,
    'hemp seeds': 15.00,
    'pumpkin seeds': 8.00,
    'walnuts': 12.00,
    'almonds': 10.00,
    'almond butter': 8.00,
    'tahini': 7.00,
    'honey': 6.00,
    'maple syrup': 8.00,
    'molasses': 5.00,
    
    // Protein
    'salmon fillet': 15.00,
    'chicken breast': 8.00,
    'chicken thighs': 6.00,
    'ground turkey': 7.00,
    'turkey slices': 5.00,
    'tofu': 3.50,
    'eggs': 4.00,
    
    // Dairy
    'greek yogurt': 5.00,
    'cheese': 6.00,
    'feta cheese': 4.50,
    'parmesan cheese': 8.00,
    'hummus': 3.50,
    
    // Bakery
    'sourdough bread': 4.00,
    'whole grain bread': 3.50,
    'whole wheat tortilla': 3.00
  };
  
  // Find matching price or use default
  const basePrice = Object.entries(pricePerUnit).find(([key]) =>
    ingredientName.toLowerCase().includes(key.toLowerCase())
  )?.[1] || 2.00;
  
  // Adjust for quantity (rough estimation)
  return Math.round((basePrice * Math.max(0.5, quantity * 0.3)) * 100) / 100;
}

export function groceryListToText(groceryList: GroceryList): string {
  const lines: string[] = [];
  lines.push('Grocery List');
  lines.push('');
  const sections = Object.keys(groceryList.sections);
  for (const section of sections) {
    const items = groceryList.sections[section];
    if (!items || items.length === 0) continue;
    lines.push(section.toUpperCase());
    for (const item of items) {
      const price = item.estimatedPrice ? ` - $${item.estimatedPrice.toFixed(2)}` : '';
      const local = item.fromFarmersMarket ? ' (local)' : '';
      lines.push(`• ${item.name} — ${item.quantity}${price}${local}`);
    }
    lines.push('');
  }
  lines.push(`Estimated total: $${groceryList.estimatedTotal.toFixed(2)}`);
  return lines.join('\n');
}

export async function shareText(text: string): Promise<boolean> {
  // Use Web Share API on iOS Safari to share into Notes or other apps
  try {
    // @ts-ignore - navigator.share is not in TS DOM lib for all targets
    if (navigator?.share) {
      // @ts-ignore
      await navigator.share({ text, title: 'Grocery List' });
      return true;
    }
  } catch (e) {
    // ignore
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function groupGroceryListByStore(groceryList: GroceryList): {
  supermarket: GroceryItem[];
  farmersMarket: GroceryItem[];
} {
  const supermarket = groceryList.items.filter(item => !item.fromFarmersMarket);
  const farmersMarket = groceryList.items.filter(item => item.fromFarmersMarket);
  
  return { supermarket, farmersMarket };
}

export function calculateGrocerySavings(groceryList: GroceryList): {
  supermarketTotal: number;
  farmersMarketTotal: number;
  totalSavings: number;
} {
  const { supermarket, farmersMarket } = groupGroceryListByStore(groceryList);
  
  const supermarketTotal = supermarket.reduce((total, item) => total + (item.estimatedPrice || 0), 0);
  const farmersMarketTotal = farmersMarket.reduce((total, item) => {
    // Assume 15% savings at farmers market for produce
    return total + ((item.estimatedPrice || 0) * 0.85);
  }, 0);
  
  const originalFarmersMarketTotal = farmersMarket.reduce((total, item) => total + (item.estimatedPrice || 0), 0);
  const totalSavings = originalFarmersMarketTotal - farmersMarketTotal;
  
  return {
    supermarketTotal,
    farmersMarketTotal,
    totalSavings
  };
}