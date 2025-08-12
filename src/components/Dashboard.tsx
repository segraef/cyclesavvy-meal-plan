import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Heart,
  CalendarCheck,
  ShoppingCart,
  ArrowsClockwise,
  User,
  Sparkle,
  TrendUp
} from '@phosphor-icons/react';
import type { UserProfile, WeeklyMealPlan, GroceryList, CycleInfo, Meal } from '@/types';
import { calculateCycleInfo, getPhaseDescription, getPhaseColor } from '@/lib/cycle-utils';
import { generateWeeklyMealPlan, calculateMealPlanCost, setMealsDataSource } from '@/lib/meal-utils';
import { generateGroceryList, calculateGrocerySavings } from '@/lib/grocery-utils';
import { WeeklyMealPlanView } from './WeeklyMealPlanView';
import { GroceryListView } from './GroceryListView';
import { loadMealsFromCsv } from '@/lib/csv-meals';
import { ThemeToggle } from './ThemeToggle';

interface DashboardProps {
  userProfile: UserProfile;
  onUpdateProfile: () => void;
}

export function Dashboard({ userProfile, onUpdateProfile }: DashboardProps) {
  const [cycleInfo, setCycleInfo] = useState<CycleInfo | null>(null);
  const [mealPlan, setMealPlan] = useState<WeeklyMealPlan | null>(null);
  const [groceryList, setGroceryList] = useState<GroceryList | null>(null);
  const [farmersMarketToggle, setFarmersMarketToggle] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [dbMeals, setDbMeals] = useState<Meal[] | null>(null);

  useEffect(() => {
    const info = calculateCycleInfo(userProfile);
    setCycleInfo(info);
    // Preload CSV meals for richer dataset
    loadMealsFromCsv()
      .then(meals => {
        if (meals.length) {
          setMealsDataSource(meals);
          setDbMeals(meals);
        }
      })
      .finally(() => {
        generateInitialMealPlan(info);
      });
  }, [userProfile]);

  const generateInitialMealPlan = async (info: CycleInfo) => {
    setIsGenerating(true);

    // Simulate a brief loading period for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    const plan = generateWeeklyMealPlan(userProfile, info.currentPhase);
    setMealPlan(plan);

    const grocery = generateGroceryList(plan, userProfile.numberOfPeople, farmersMarketToggle);
    setGroceryList(grocery);

    setIsGenerating(false);
  };

  const regenerateMealPlan = async () => {
    if (!cycleInfo) return;

    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const plan = generateWeeklyMealPlan(userProfile, cycleInfo.currentPhase);
    setMealPlan(plan);

    const grocery = generateGroceryList(plan, userProfile.numberOfPeople, farmersMarketToggle);
    setGroceryList(grocery);

    setIsGenerating(false);
  };

  const toggleFarmersMarket = () => {
    if (!mealPlan) return;

    const newToggleState = !farmersMarketToggle;
    setFarmersMarketToggle(newToggleState);

    const grocery = generateGroceryList(mealPlan, userProfile.numberOfPeople, newToggleState);
    setGroceryList(grocery);
  };

  const getPhaseProgress = () => {
    if (!cycleInfo) return 0;
    return (cycleInfo.dayInCycle / userProfile.averageCycleLength) * 100;
  };

  const getMealPlanCost = () => {
    if (!mealPlan) return 0;
    return calculateMealPlanCost(mealPlan, userProfile.numberOfPeople);
  };

  const getBudgetStatus = () => {
    const cost = getMealPlanCost();
    const percentage = (cost / userProfile.weeklyBudget) * 100;

    if (percentage <= 80) return { status: 'under', color: 'text-green-600' };
    if (percentage <= 100) return { status: 'on-track', color: 'text-yellow-600' };
    return { status: 'over', color: 'text-red-600' };
  };

  if (!cycleInfo) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const budgetStatus = getBudgetStatus();
  const savings = groceryList ? calculateGrocerySavings(groceryList) : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-primary" weight="fill" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">CycleCare</h1>
                <p className="text-muted-foreground">Your personalized meal planning companion</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" onClick={onUpdateProfile}>
                <User className="w-4 h-4 mr-2" />
                Update Profile
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Cycle Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                Current Cycle Phase
              </CardTitle>
              <CardDescription>{getPhaseDescription(cycleInfo.currentPhase)}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className={getPhaseColor(cycleInfo.currentPhase)} variant="secondary">
                    {cycleInfo.currentPhase.charAt(0).toUpperCase() + cycleInfo.currentPhase.slice(1)} Phase
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Day {cycleInfo.dayInCycle} of {userProfile.averageCycleLength}
                  </span>
                </div>
                <Progress value={getPhaseProgress()} className="h-2" />
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-foreground">{cycleInfo.daysUntilNextPeriod}</p>
                    <p className="text-xs text-muted-foreground">Days until next period</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{cycleInfo.nutritionalFocus.length}</p>
                    <p className="text-xs text-muted-foreground">Key nutrients to focus on</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendUp className="w-5 h-5 text-secondary" />
                Budget Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className={`text-2xl font-bold ${budgetStatus.color}`}>
                  ${getMealPlanCost().toFixed(0)}
                </p>
                <p className="text-xs text-muted-foreground mb-2">
                  of ${userProfile.weeklyBudget} budget
                </p>
                <Progress
                  value={Math.min((getMealPlanCost() / userProfile.weeklyBudget) * 100, 100)}
                  className="h-2"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {budgetStatus.status === 'under' && 'Under budget ✓'}
                  {budgetStatus.status === 'on-track' && 'On track'}
                  {budgetStatus.status === 'over' && 'Over budget'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkle className="w-5 h-5 text-accent" />
                This Week's Focus
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {cycleInfo.nutritionalFocus.slice(0, 3).map((nutrient, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {nutrient}
                  </Badge>
                ))}
                {cycleInfo.nutritionalFocus.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{cycleInfo.nutritionalFocus.length - 3} more
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="meal-plan" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-fit grid-cols-3">
              <TabsTrigger value="meal-plan" className="flex items-center gap-2">
                <CalendarCheck className="w-4 h-4" />
                Meal Plan
              </TabsTrigger>
              <TabsTrigger value="grocery-list" className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Grocery List
              </TabsTrigger>
              <TabsTrigger value="meals-db" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Meals DB
              </TabsTrigger>
            </TabsList>

            <Button
              onClick={regenerateMealPlan}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <ArrowsClockwise className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? 'Generating...' : 'New Plan'}
            </Button>
          </div>

          <TabsContent value="meal-plan">
            {mealPlan ? (
              <WeeklyMealPlanView
                mealPlan={mealPlan}
                cycleInfo={cycleInfo}
                isLoading={isGenerating}
              />
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <CalendarCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Generating your personalized meal plan...</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="grocery-list">
            {groceryList ? (
              <GroceryListView
                groceryList={groceryList}
                farmersMarketToggle={farmersMarketToggle}
                onToggleFarmersMarket={toggleFarmersMarket}
                savings={savings}
              />
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Generating your grocery list...</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="meals-db">
            <Card>
              <CardHeader>
                <CardTitle>Meals from CSV</CardTitle>
                <CardDescription>
                  {dbMeals ? `${dbMeals.length} meals loaded` : 'Loading meals...'}
                </CardDescription>
              </CardHeader>
              {dbMeals && (
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dbMeals.slice(0, 12).map((m) => (
                      <div key={m.id} className="p-3 rounded border">
                        <div className="flex items-center justify-between">
                          <div className="font-medium">{m.name}</div>
                          <Badge variant="outline">{m.cuisine}</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.description}</div>
                        <div className="text-xs mt-2">Cost: ${m.estimatedCost.toFixed(2)} • Prep: {m.prepTime}m</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
