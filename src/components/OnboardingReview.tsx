import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Calendar, 
  Leaf, 
  CurrencyDollar, 
  Clock, 
  Users, 
  PencilSimple, 
  Heart,
  ShieldWarning 
} from '@phosphor-icons/react';
import type { UserProfile } from '@/types';
import { calculateCycleInfo } from '@/lib/cycle-utils';

interface OnboardingReviewProps {
  profile: UserProfile;
  onEdit: (step: number) => void;
}

export function OnboardingReview({ profile, onEdit }: OnboardingReviewProps) {
  const cycleInfo = calculateCycleInfo(profile);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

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

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'menstrual': return 'bg-red-100 text-red-800 border-red-200';
      case 'follicular': return 'bg-green-100 text-green-800 border-green-200';
      case 'ovulatory': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'luteal': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Cycle Status */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" weight="fill" />
            Your Current Cycle Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getPhaseColor(cycleInfo.currentPhase)}`}>
                {cycleInfo.currentPhase.charAt(0).toUpperCase() + cycleInfo.currentPhase.slice(1)} Phase
              </div>
              <p className="text-xs text-muted-foreground mt-1">Current phase</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{cycleInfo.dayInCycle}</p>
              <p className="text-xs text-muted-foreground">Day in cycle</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{cycleInfo.daysUntilNextPeriod}</p>
              <p className="text-xs text-muted-foreground">Days until next period</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cycle Information */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-secondary" />
              Cycle Information
            </CardTitle>
            <CardDescription>Your menstrual cycle details</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(1)}>
            <PencilSimple className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm font-medium">Last period started</p>
              <p className="text-sm text-muted-foreground">{formatDate(profile.lastPeriodStart)}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Cycle length</p>
              <p className="text-sm text-muted-foreground">{profile.averageCycleLength} days</p>
            </div>
            <div>
              <p className="text-sm font-medium">Period length</p>
              <p className="text-sm text-muted-foreground">{profile.averagePeriodLength} days</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dietary Preferences */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-secondary" />
              Dietary Preferences
            </CardTitle>
            <CardDescription>Your food preferences and restrictions</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(2)}>
            <PencilSimple className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Diet type</p>
            <Badge variant="secondary" className="capitalize">
              {profile.dietType}
            </Badge>
          </div>

          {profile.allergies && profile.allergies.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2 flex items-center gap-1">
                <ShieldWarning className="w-4 h-4 text-destructive" />
                Allergies & Intolerances
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.allergies.map((allergy) => (
                  <Badge key={allergy} variant="destructive">
                    {allergy}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {profile.cuisinePreferences && profile.cuisinePreferences.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Cuisine preferences</p>
              <div className="flex flex-wrap gap-2">
                {profile.cuisinePreferences.map((cuisine) => (
                  <Badge key={cuisine} variant="outline">
                    {cuisine}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {profile.ingredientExclusions && profile.ingredientExclusions.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Ingredient exclusions</p>
              <div className="flex flex-wrap gap-2">
                {profile.ingredientExclusions.map((exclusion) => (
                  <Badge key={exclusion} variant="outline">
                    {exclusion}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cooking Preferences */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Cooking Preferences
            </CardTitle>
            <CardDescription>Your lifestyle and cooking constraints</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(3)}>
            <PencilSimple className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <CurrencyDollar className="w-4 h-4 text-secondary" />
              <div>
                <p className="text-sm font-medium">Weekly budget</p>
                <p className="text-sm text-muted-foreground">{formatCurrency(profile.weeklyBudget)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm font-medium">Max cooking time</p>
                <p className="text-sm text-muted-foreground">{formatTime(profile.preferredCookingTime)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-accent" />
              <div>
                <p className="text-sm font-medium">Household size</p>
                <p className="text-sm text-muted-foreground">
                  {profile.numberOfPeople} {profile.numberOfPeople === 1 ? 'person' : 'people'}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Ready to start */}
      <div className="text-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
        <Heart className="w-12 h-12 text-primary mx-auto mb-4" weight="fill" />
        <h3 className="text-xl font-semibold mb-2">You're all set!</h3>
        <p className="text-muted-foreground mb-4">
          Based on your profile, we'll create personalized meal plans that support your health 
          throughout your menstrual cycle. You can always update your preferences later.
        </p>
        <div className="bg-background/50 rounded-lg p-4 text-left">
          <h4 className="font-medium mb-2">What happens next:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• We'll generate meal recommendations for your current {cycleInfo.currentPhase} phase</li>
            <li>• Recipes will match your {profile.dietType} diet and avoid your allergens</li>
            <li>• Cooking times will be {formatTime(profile.preferredCookingTime)} or less</li>
            <li>• Grocery lists will stay within your {formatCurrency(profile.weeklyBudget)} budget</li>
          </ul>
        </div>
      </div>
    </div>
  );
}