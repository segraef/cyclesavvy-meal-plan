import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { CurrencyDollar, Clock, Users } from '@phosphor-icons/react';
import type { UserProfile } from '@/types';

interface OnboardingStepThreeProps {
  profile: Partial<UserProfile>;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

export function OnboardingStepThree({ profile, updateProfile }: OnboardingStepThreeProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes} minutes`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (remainingMinutes === 0) return `${hours} hour${hours !== 1 ? 's' : ''}`;
    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CurrencyDollar className="w-5 h-5 text-secondary" />
            Weekly Budget
          </CardTitle>
          <CardDescription>
            What's your weekly grocery budget for meal planning?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label htmlFor="budget">Weekly budget: {formatCurrency(profile.weeklyBudget || 100)}</Label>
            <Slider
              id="budget"
              min={30}
              max={300}
              step={10}
              value={[profile.weeklyBudget || 100]}
              onValueChange={(values) => updateProfile({ weeklyBudget: values[0] })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>$30/week</span>
              <span>$300/week</span>
            </div>
          </div>

          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
            <h4 className="font-medium text-secondary mb-2">Budget Guidelines</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>$50-80/week:</strong> Budget-friendly with basic ingredients</li>
              <li>• <strong>$80-150/week:</strong> Balanced variety with some premium items</li>
              <li>• <strong>$150+/week:</strong> Premium ingredients and specialty items</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Cooking Time
          </CardTitle>
          <CardDescription>
            How much time do you prefer to spend cooking each meal?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label htmlFor="cookingTime">
              Preferred cooking time: {formatTime(profile.preferredCookingTime || 30)}
            </Label>
            <Slider
              id="cookingTime"
              min={5}
              max={90}
              step={5}
              value={[profile.preferredCookingTime || 30]}
              onValueChange={(values) => updateProfile({ preferredCookingTime: values[0] })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>5 min</span>
              <span>90 min</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-muted rounded-lg">
              <p className="font-medium text-sm">Quick & Easy</p>
              <p className="text-xs text-muted-foreground">5-15 minutes</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="font-medium text-sm">Moderate</p>
              <p className="text-xs text-muted-foreground">20-45 minutes</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="font-medium text-sm">Elaborate</p>
              <p className="text-xs text-muted-foreground">60+ minutes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            Household Size
          </CardTitle>
          <CardDescription>
            How many people are you planning meals for?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="numberOfPeople">Number of people</Label>
            <Input
              id="numberOfPeople"
              type="number"
              min="1"
              max="8"
              value={profile.numberOfPeople || ''}
              onChange={(e) => updateProfile({ numberOfPeople: parseInt(e.target.value) || 1 })}
              placeholder="1"
              className="w-24"
            />
            <p className="text-xs text-muted-foreground">
              This affects ingredient quantities and grocery costs
            </p>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <h4 className="font-medium text-primary mb-2">Portion Planning</h4>
            <p className="text-sm text-muted-foreground">
              We'll automatically scale ingredient quantities and costs based on your household size. 
              This ensures you have the right amount of food without waste.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <h4 className="font-medium text-accent mb-2">Your meal plan will include:</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Recipes that take {formatTime(profile.preferredCookingTime || 30)} or less</li>
          <li>• Grocery costs within your {formatCurrency(profile.weeklyBudget || 100)} weekly budget</li>
          <li>• Portions sized for {profile.numberOfPeople || 1} {(profile.numberOfPeople || 1) === 1 ? 'person' : 'people'}</li>
          <li>• Foods aligned with your current menstrual cycle phase</li>
        </ul>
      </div>
    </div>
  );
}