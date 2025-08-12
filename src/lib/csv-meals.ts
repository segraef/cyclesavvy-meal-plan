import type { Meal, Ingredient, CyclePhase, DietType } from '@/types';
import { getPhaseRecommendations } from './cycle-utils';
import { estimatePrice as estimateIngredientPrice } from './grocery-utils';

// Resolve the CSV asset URL via Vite so it works in dev and build
// CSV moved to src/data for clarity
const csvUrl = new URL('../data/cycle_meals_database.csv', import.meta.url).href;

// Minimal CSV parser that supports quoted fields and commas inside quotes
function parseCSV(content: string): string[][] {
  const rows: string[][] = [];
  let i = 0;
  const len = content.length;
  let field = '';
  let row: string[] = [];
  let inQuotes = false;

  while (i < len) {
    const char = content[i];
    if (inQuotes) {
      if (char === '"') {
        if (content[i + 1] === '"') { // escaped quote
          field += '"';
          i += 2;
          continue;
        } else {
          inQuotes = false;
          i++;
          continue;
        }
      } else {
        field += char;
        i++;
        continue;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
        i++;
        continue;
      }
      if (char === ',') {
        row.push(field);
        field = '';
        i++;
        continue;
      }
      if (char === '\n') {
        row.push(field);
        rows.push(row);
        field = '';
        row = [];
        i++;
        continue;
      }
      if (char === '\r') { // handle CRLF
        i++;
        continue;
      }
      field += char;
      i++;
    }
  }
  // push last field/row
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function normalizeSection(section: string | undefined): Ingredient['section'] {
  const s = (section || '').toLowerCase().trim();
  if (s === 'produce') return 'produce';
  if (s === 'dairy' || s === 'eggs') return 'dairy';
  if (s === 'meat' || s === 'seafood') return 'meat';
  if (s === 'frozen') return 'frozen';
  if (s === 'bakery') return 'bakery';
  // map canned/other to pantry
  return 'pantry';
}

function parseIngredients(cell: string): Ingredient[] {
  // ingredients are like: name|amount|unit|section; name2|...
  if (!cell) return [];
  return cell.split(';').map(part => part.trim()).filter(Boolean).map(part => {
    const [nameRaw, qtyRaw, unitRaw, sectionRaw] = part.split('|').map(s => (s || '').trim());
    const name = nameRaw.replace(/\s+/g, ' ').trim();
    const unit = unitRaw || undefined;
    const quantity = qtyRaw ? `${qtyRaw}${unit ? ' ' + unit : ''}` : '1';
    return {
      name,
      quantity,
      unit,
      section: normalizeSection(sectionRaw)
    } as Ingredient;
  });
}

function toDietArray(d: string): DietType[] {
  const v = (d || '').toLowerCase().trim() as DietType;
  if (!v) return ['omnivore'];
  return [v];
}

function toPhaseArray(p: string): CyclePhase[] {
  const v = (p || '').toLowerCase().trim() as CyclePhase;
  const phases: CyclePhase[] = ['menstrual','follicular','ovulatory','luteal'];
  return phases.includes(v) ? [v] : ['follicular'];
}

function parseNumber(n: string, fallback = 0): number {
  const num = Number(n);
  return Number.isFinite(num) ? num : fallback;
}

function parseQuantityNumber(quantityString: string): number {
  const match = quantityString.match(/^(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 1;
}

function inferNutritionalFocusFromPhase(phases: CyclePhase[]): string[] {
  // take first phase for now
  const phase = phases[0] ?? 'follicular';
  const rec = getPhaseRecommendations(phase);
  return rec.nutritionalFocus.map(s => s.toLowerCase());
}

function estimateMealCost(ingredients: Ingredient[]): number {
  // rough sum of ingredient estimates scaled by quantity
  let total = 0;
  for (const ing of ingredients) {
    const qty = parseQuantityNumber(ing.quantity);
    total += estimateIngredientPrice(ing.name, qty) || 0;
  }
  // average per serving: assume recipe serves 2
  const perServing = total / 2;
  return Math.round(perServing * 100) / 100;
}

export async function loadMealsFromCsv(): Promise<Meal[]> {
  const res = await fetch(csvUrl);
  if (!res.ok) throw new Error(`Failed to load CSV: ${res.status}`);
  const text = await res.text();
  const rows = parseCSV(text);
  if (rows.length <= 1) return [];
  const header = rows[0].map(h => h.trim().toLowerCase());
  const idx = (name: string) => header.indexOf(name);

  const meals: Meal[] = [];
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.length === 0) continue;
    const id = row[idx('meal_id')]?.trim();
    const name = row[idx('meal_name')]?.trim();
    if (!id || !name) continue;

    const description = row[idx('description')]?.trim() || '';
    const phases = toPhaseArray(row[idx('cycle_phases')] || '');
    const dietary = toDietArray(row[idx('dietary_type')] || '');
    const cuisine = row[idx('cuisine')]?.trim() || 'Various';
    const prepTime = parseNumber(row[idx('prep_time_minutes')] || '15', 15);
    const ingredients = parseIngredients(row[idx('ingredients')] || '');

    const nutritionalFocus = inferNutritionalFocusFromPhase(phases);
    const estimatedCost = estimateMealCost(ingredients);

    meals.push({
      id: String(id),
      name,
      description,
      ingredients,
      prepTime,
      cuisine,
      dietaryType: dietary,
      suitableCyclePhases: phases,
      estimatedCost,
      // Until CSV adds an explicit meal_type column, expose meals for all times
      mealType: ['breakfast','lunch','dinner'],
      nutritionalFocus,
    });
  }

  return meals;
}
