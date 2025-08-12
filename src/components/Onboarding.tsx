import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Heart, ArrowRight, ArrowLeft } from '@phosphor-icons/react';
import { OnboardingStepOne } from './OnboardingStepOne';
import { OnboardingStepTwo } from './OnboardingStepTwo';
import { OnboardingStepThree } from './OnboardingStepThree';
import { OnboardingReview } from './OnboardingReview';
import type { UserProfile, DietType } from '@/types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    averageCycleLength: 28,
    averagePeriodLength: 5,
    dietType: 'omnivore' as DietType,
    allergies: [],
    cuisinePreferences: [],
    weeklyBudget: 100,
    preferredCookingTime: 30,
    numberOfPeople: 1,
    ingredientExclusions: []
  });

  const totalSteps = 4;
  const progressPercentage = (currentStep / totalSteps) * 100;

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    if (isProfileComplete()) {
      onComplete(profile as UserProfile);
    }
  };

  const isProfileComplete = (): boolean => {
    return !!(
      profile.lastPeriodStart &&
      profile.averageCycleLength &&
      profile.averagePeriodLength &&
      profile.dietType &&
      profile.weeklyBudget &&
      profile.preferredCookingTime &&
      profile.numberOfPeople
    );
  };

  const canProceedToNext = (): boolean => {
    switch (currentStep) {
      case 1:
        return !!(profile.lastPeriodStart && profile.averageCycleLength && profile.averagePeriodLength);
      case 2:
        return !!(profile.dietType);
      case 3:
        return !!(profile.weeklyBudget && profile.preferredCookingTime && profile.numberOfPeople);
      default:
        return true;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <OnboardingStepOne
            profile={profile}
            updateProfile={updateProfile}
          />
        );
      case 2:
        return (
          <OnboardingStepTwo
            profile={profile}
            updateProfile={updateProfile}
          />
        );
      case 3:
        return (
          <OnboardingStepThree
            profile={profile}
            updateProfile={updateProfile}
          />
        );
      case 4:
        return (
          <OnboardingReview
            profile={profile as UserProfile}
            onEdit={(step) => setCurrentStep(step)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-primary" weight="fill" />
            <h1 className="text-3xl font-bold text-foreground">CycleCare</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Personalized meal planning for your menstrual cycle
          </p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progressPercentage)}% complete
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">
              {currentStep === 1 && "Tell us about your cycle"}
              {currentStep === 2 && "Your dietary preferences"}
              {currentStep === 3 && "Cooking preferences"}
              {currentStep === 4 && "Review your profile"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "This helps us understand your menstrual cycle pattern"}
              {currentStep === 2 && "We'll customize meals based on your dietary needs"}
              {currentStep === 3 && "Let's match meals to your lifestyle"}
              {currentStep === 4 && "Make sure everything looks correct"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {renderStep()}
          </CardContent>
        </Card>

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button
              onClick={nextStep}
              disabled={!canProceedToNext()}
              className="flex items-center gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={!isProfileComplete()}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90"
            >
              Complete Setup
              <Heart className="w-4 h-4" weight="fill" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}