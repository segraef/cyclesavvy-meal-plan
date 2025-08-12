import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import {
  Clock,
  CurrencyDollar,
  ForkKnife,
  Info,
  Leaf,
  Fish,
  Egg
} from '@phosphor-icons/react';
import type { WeeklyMealPlan, CycleInfo, Meal } from '@/types';
import { countTargetedNutrients } from '@/lib/meal-utils';

interface WeeklyMealPlanViewProps {
  mealPlan: WeeklyMealPlan;
  cycleInfo: CycleInfo;
  isLoading?: boolean;
}

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const mealTypeLabels = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner'
};

const getDietIcon = (dietTypes: string[]) => {
  if (dietTypes.includes('vegan')) return <Leaf className="w-3 h-3 text-green-600" />;
  if (dietTypes.includes('vegetarian')) return <Leaf className="w-3 h-3 text-green-500" />;
  if (dietTypes.includes('pescatarian')) return <Fish className="w-3 h-3 text-blue-600" />;
  return <Egg className="w-3 h-3 text-orange-600" />;
};

const getDietLabel = (dietTypes: string[]) => {
  if (dietTypes.includes('vegan')) return 'Vegan';
  if (dietTypes.includes('vegetarian')) return 'Vegetarian';
  if (dietTypes.includes('pescatarian')) return 'Pescatarian';
  if (dietTypes.includes('keto')) return 'Keto';
  if (dietTypes.includes('paleo')) return 'Paleo';
  return 'Omnivore';
};

interface MealCardProps {
  meal: Meal;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  day: string;
  cycleInfo: CycleInfo;
}

function MealCard({ meal, mealType, day, cycleInfo }: MealCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
  <Card className="h-full min-h-[160px] flex-1 cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader className="pb-3 min-h-[72px]">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-sm font-medium line-clamp-2 mb-1">
                  {meal.name}
                </CardTitle>
                <CardDescription className="text-xs line-clamp-2">
                  {meal.description}
                </CardDescription>
              </div>
              <Info className="w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" />
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{meal.prepTime}m</span>
              </div>
              <div className="flex items-center gap-1">
                <CurrencyDollar className="w-3 h-3" />
                <span>{formatCurrency(meal.estimatedCost)}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs">
                {meal.cuisine}
              </Badge>
              <div className="flex items-center gap-1">
                {getDietIcon(meal.dietaryType)}
                <span className="text-xs text-muted-foreground">
                  {getDietLabel(meal.dietaryType)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ForkKnife className="w-5 h-5 text-primary" />
            {meal.name}
          </DialogTitle>
          <DialogDescription>
            {mealTypeLabels[mealType]} for {day}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div>
            <p className="text-foreground">{meal.description}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <p className="text-sm font-medium">{meal.prepTime} min</p>
              <p className="text-xs text-muted-foreground">Prep time</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <CurrencyDollar className="w-4 h-4 text-secondary" />
              </div>
              <p className="text-sm font-medium">{formatCurrency(meal.estimatedCost)}</p>
              <p className="text-xs text-muted-foreground">Per serving</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                {getDietIcon(meal.dietaryType)}
              </div>
              <p className="text-sm font-medium">{getDietLabel(meal.dietaryType)}</p>
              <p className="text-xs text-muted-foreground">Diet type</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <ForkKnife className="w-4 h-4 text-accent" />
              </div>
              <p className="text-sm font-medium">{meal.cuisine}</p>
              <p className="text-xs text-muted-foreground">Cuisine</p>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="font-medium mb-3">Nutritional Focus</h4>
            <div className="flex flex-wrap gap-2">
              {meal.nutritionalFocus.map((focus, index) => (
                <Badge key={index} variant="secondary">
                  {focus.replace('-', ' ')}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">Ingredients</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {meal.ingredients.map((ingredient, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-muted rounded">
                  <span className="text-sm">{ingredient.name}</span>
                  <span className="text-sm text-muted-foreground">{ingredient.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <h4 className="font-medium text-primary mb-2">Why this meal supports your cycle</h4>
            <p className="text-sm text-muted-foreground">
              This meal is recommended for the {cycleInfo.currentPhase} phase because it provides key nutrients
              like {meal.nutritionalFocus.slice(0, 2).join(' and ')} that support your body's needs during this time.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function WeeklyMealPlanView({ mealPlan, cycleInfo, isLoading = false }: WeeklyMealPlanViewProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        {daysOfWeek.map((day) => (
          <Card key={day}>
            <CardHeader>
              <CardTitle className="text-lg">{day}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['breakfast', 'lunch', 'dinner'].map((mealType) => (
                  <div key={mealType} className="h-32 bg-muted animate-pulse rounded-lg"></div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const totalWeeklyCost = Object.values(mealPlan).reduce((total, dayMeals) => {
    return total + dayMeals.breakfast.estimatedCost + dayMeals.lunch.estimatedCost + dayMeals.dinner.estimatedCost;
  }, 0);
  const targetedNutrients = countTargetedNutrients(mealPlan);

  return (
    <div className="space-y-6">
      {/* Weekly Overview */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ForkKnife className="w-5 h-5 text-primary" />
            Your {cycleInfo.currentPhase.charAt(0).toUpperCase() + cycleInfo.currentPhase.slice(1)} Phase Meal Plan
          </CardTitle>
          <CardDescription>
            Meals selected to support your nutritional needs during this cycle phase
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{Object.keys(mealPlan).length * 3}</p>
              <p className="text-sm text-muted-foreground">Total meals planned</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-secondary">
                ${totalWeeklyCost.toFixed(0)}
              </p>
              <p className="text-sm text-muted-foreground">Estimated weekly cost</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">{targetedNutrients}</p>
              <p className="text-sm text-muted-foreground">Key nutrients targeted</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Meal Plans */}
      {daysOfWeek.map((day) => (
        <Card key={day}>
          <CardHeader>
            <CardTitle className="text-lg">{day}</CardTitle>
            <CardDescription>
              Daily cost: ${(mealPlan[day].breakfast.estimatedCost + mealPlan[day].lunch.estimatedCost + mealPlan[day].dinner.estimatedCost).toFixed(2)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <div className="flex flex-col h-full">
                <h4 className="font-medium text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                  Breakfast
                </h4>
                <MealCard
                  meal={mealPlan[day].breakfast}
                  mealType="breakfast"
                  day={day}
                  cycleInfo={cycleInfo}
                />
              </div>
              <div className="flex flex-col h-full">
                <h4 className="font-medium text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                  Lunch
                </h4>
                <MealCard
                  meal={mealPlan[day].lunch}
                  mealType="lunch"
                  day={day}
                  cycleInfo={cycleInfo}
                />
              </div>
              <div className="flex flex-col h-full">
                <h4 className="font-medium text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                  Dinner
                </h4>
                <MealCard
                  meal={mealPlan[day].dinner}
                  mealType="dinner"
                  day={day}
                  cycleInfo={cycleInfo}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
