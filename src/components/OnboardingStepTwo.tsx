import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Leaf, Fish, Egg, BowlFood, X } from '@phosphor-icons/react';
import type { UserProfile, DietType } from '@/types';

interface OnboardingStepTwoProps {
  profile: Partial<UserProfile>;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const dietOptions: { type: DietType; label: string; description: string; icon: any }[] = [
  { type: 'omnivore', label: 'Omnivore', description: 'Eats all foods including meat', icon: Egg },
  { type: 'vegetarian', label: 'Vegetarian', description: 'No meat, but includes dairy and eggs', icon: Leaf },
  { type: 'vegan', label: 'Vegan', description: 'No animal products at all', icon: Leaf },
  { type: 'pescatarian', label: 'Pescatarian', description: 'Vegetarian plus fish and seafood', icon: Fish },
  { type: 'keto', label: 'Keto', description: 'Very low carb, high fat diet', icon: Egg },
  { type: 'paleo', label: 'Paleo', description: 'Whole foods, no grains or legumes', icon: BowlFood }
];

const commonCuisines = [
  'Mediterranean', 'Asian', 'Italian', 'Mexican', 'Indian', 'American',
  'Thai', 'Greek', 'Japanese', 'Middle Eastern', 'Tropical', 'French'
];

const commonAllergies = [
  'nuts', 'peanuts', 'dairy', 'eggs', 'soy', 'gluten', 'shellfish', 'fish', 'sesame'
];

export function OnboardingStepTwo({ profile, updateProfile }: OnboardingStepTwoProps) {
  const [allergyInput, setAllergyInput] = useState('');
  const [cuisineInput, setCuisineInput] = useState('');
  const [exclusionInput, setExclusionInput] = useState('');

  const addAllergy = (allergy: string) => {
    const current = profile.allergies || [];
    if (!current.includes(allergy)) {
      updateProfile({ allergies: [...current, allergy] });
    }
  };

  const removeAllergy = (allergy: string) => {
    const current = profile.allergies || [];
    updateProfile({ allergies: current.filter(a => a !== allergy) });
  };

  const addCuisine = (cuisine: string) => {
    const current = profile.cuisinePreferences || [];
    if (!current.includes(cuisine)) {
      updateProfile({ cuisinePreferences: [...current, cuisine] });
    }
  };

  const removeCuisine = (cuisine: string) => {
    const current = profile.cuisinePreferences || [];
    updateProfile({ cuisinePreferences: current.filter(c => c !== cuisine) });
  };

  const addExclusion = (exclusion: string) => {
    const current = profile.ingredientExclusions || [];
    if (!current.includes(exclusion)) {
      updateProfile({ ingredientExclusions: [...current, exclusion] });
    }
  };

  const removeExclusion = (exclusion: string) => {
    const current = profile.ingredientExclusions || [];
    updateProfile({ ingredientExclusions: current.filter(e => e !== exclusion) });
  };

  const handleAllergyKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && allergyInput.trim()) {
      addAllergy(allergyInput.trim());
      setAllergyInput('');
    }
  };

  const handleCuisineKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && cuisineInput.trim()) {
      addCuisine(cuisineInput.trim());
      setCuisineInput('');
    }
  };

  const handleExclusionKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && exclusionInput.trim()) {
      addExclusion(exclusionInput.trim());
      setExclusionInput('');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-secondary" />
            Diet Type
          </CardTitle>
          <CardDescription>
            Choose the diet type that best describes your eating style
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dietOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Button
                  key={option.type}
                  variant={profile.dietType === option.type ? "default" : "outline"}
                  className="h-auto p-4 flex flex-col items-start gap-2 text-left"
                  onClick={() => updateProfile({ dietType: option.type })}
                >
                  <div className="flex items-center gap-2 w-full">
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{option.label}</span>
                  </div>
                  <span className="text-xs opacity-70">{option.description}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Allergies & Intolerances</CardTitle>
          <CardDescription>
            Tell us about any foods you need to avoid
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Common allergies</Label>
            <div className="flex flex-wrap gap-2">
              {commonAllergies.map((allergy) => (
                <Button
                  key={allergy}
                  variant={(profile.allergies || []).includes(allergy) ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    if ((profile.allergies || []).includes(allergy)) {
                      removeAllergy(allergy);
                    } else {
                      addAllergy(allergy);
                    }
                  }}
                >
                  {allergy}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Other allergies (press Enter to add)</Label>
            <Textarea
              id="allergies"
              placeholder="Type an allergy and press Enter..."
              value={allergyInput}
              onChange={(e) => setAllergyInput(e.target.value)}
              onKeyPress={handleAllergyKeyPress}
              rows={2}
            />
          </div>

          {(profile.allergies || []).length > 0 && (
            <div className="space-y-2">
              <Label>Your allergies</Label>
              <div className="flex flex-wrap gap-2">
                {(profile.allergies || []).map((allergy) => (
                  <Badge key={allergy} variant="secondary" className="flex items-center gap-1">
                    {allergy}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-destructive"
                      onClick={() => removeAllergy(allergy)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cuisine Preferences</CardTitle>
          <CardDescription>
            What types of cuisine do you enjoy? (Optional)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Popular cuisines</Label>
            <div className="flex flex-wrap gap-2">
              {commonCuisines.map((cuisine) => (
                <Button
                  key={cuisine}
                  variant={(profile.cuisinePreferences || []).includes(cuisine) ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    if ((profile.cuisinePreferences || []).includes(cuisine)) {
                      removeCuisine(cuisine);
                    } else {
                      addCuisine(cuisine);
                    }
                  }}
                >
                  {cuisine}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cuisines">Other preferences (press Enter to add)</Label>
            <Textarea
              id="cuisines"
              placeholder="Type a cuisine and press Enter..."
              value={cuisineInput}
              onChange={(e) => setCuisineInput(e.target.value)}
              onKeyPress={handleCuisineKeyPress}
              rows={2}
            />
          </div>

          {(profile.cuisinePreferences || []).length > 0 && (
            <div className="space-y-2">
              <Label>Your preferences</Label>
              <div className="flex flex-wrap gap-2">
                {(profile.cuisinePreferences || []).map((cuisine) => (
                  <Badge key={cuisine} variant="secondary" className="flex items-center gap-1">
                    {cuisine}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-destructive"
                      onClick={() => removeCuisine(cuisine)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ingredient Exclusions</CardTitle>
          <CardDescription>
            Any specific ingredients you'd like to avoid? (Optional)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="exclusions">Ingredients to exclude (press Enter to add)</Label>
            <Textarea
              id="exclusions"
              placeholder="e.g., mushrooms, cilantro, spicy foods..."
              value={exclusionInput}
              onChange={(e) => setExclusionInput(e.target.value)}
              onKeyPress={handleExclusionKeyPress}
              rows={2}
            />
          </div>

          {(profile.ingredientExclusions || []).length > 0 && (
            <div className="space-y-2">
              <Label>Excluded ingredients</Label>
              <div className="flex flex-wrap gap-2">
                {(profile.ingredientExclusions || []).map((exclusion) => (
                  <Badge key={exclusion} variant="secondary" className="flex items-center gap-1">
                    {exclusion}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-destructive"
                      onClick={() => removeExclusion(exclusion)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
