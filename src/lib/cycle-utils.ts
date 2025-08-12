import type { CyclePhase, CycleInfo, UserProfile } from '../types';

export function calculateCycleInfo(userProfile: UserProfile): CycleInfo {
  const { lastPeriodStart, averageCycleLength } = userProfile;
  const lastPeriodDate = new Date(lastPeriodStart);
  const today = new Date();
  
  // Calculate days since last period
  const daysSinceLastPeriod = Math.floor(
    (today.getTime() - lastPeriodDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // Calculate current day in cycle (1-based)
  const dayInCycle = (daysSinceLastPeriod % averageCycleLength) + 1;
  
  // Calculate days until next period
  const daysUntilNextPeriod = averageCycleLength - daysSinceLastPeriod % averageCycleLength;
  
  // Determine current phase
  const currentPhase = calculateCyclePhase(dayInCycle, userProfile.averagePeriodLength);
  
  // Get phase-specific recommendations
  const { nutritionalFocus, recommendedFoods } = getPhaseRecommendations(currentPhase);
  
  return {
    currentPhase,
    dayInCycle,
    daysUntilNextPeriod,
    nutritionalFocus,
    recommendedFoods
  };
}

export function calculateCyclePhase(dayInCycle: number, periodLength: number): CyclePhase {
  if (dayInCycle <= periodLength) {
    return 'menstrual';
  } else if (dayInCycle <= 13) {
    return 'follicular';
  } else if (dayInCycle <= 16) {
    return 'ovulatory';
  } else {
    return 'luteal';
  }
}

export function getPhaseRecommendations(phase: CyclePhase): {
  nutritionalFocus: string[];
  recommendedFoods: string[];
} {
  switch (phase) {
    case 'menstrual':
      return {
        nutritionalFocus: ['Iron', 'Magnesium', 'Omega-3 fatty acids', 'Vitamin C'],
        recommendedFoods: ['Dark leafy greens', 'Dark chocolate', 'Salmon', 'Lentils', 'Citrus fruits', 'Ginger']
      };
    case 'follicular':
      return {
        nutritionalFocus: ['Protein', 'Vitamin E', 'Folate', 'Zinc'],
        recommendedFoods: ['Lean proteins', 'Nuts and seeds', 'Fresh vegetables', 'Whole grains', 'Avocado']
      };
    case 'ovulatory':
      return {
        nutritionalFocus: ['Antioxidants', 'Healthy fats', 'Vitamin D', 'Calcium'],
        recommendedFoods: ['Berries', 'Eggs', 'Fatty fish', 'Dairy products', 'Colorful vegetables']
      };
    case 'luteal':
      return {
        nutritionalFocus: ['Complex carbohydrates', 'B vitamins', 'Magnesium', 'Fiber'],
        recommendedFoods: ['Sweet potatoes', 'Quinoa', 'Bananas', 'Chickpeas', 'Pumpkin seeds', 'Herbal teas']
      };
  }
}

export function getPhaseDescription(phase: CyclePhase): string {
  switch (phase) {
    case 'menstrual':
      return 'Days 1-5: Focus on iron-rich foods to replenish what\'s lost and anti-inflammatory foods for comfort.';
    case 'follicular':
      return 'Days 1-13: Energy is building. Focus on fresh, light foods and lean proteins to support increasing activity.';
    case 'ovulatory':
      return 'Days 14-16: Peak fertility time. Emphasize antioxidants and healthy fats to support hormone production.';
    case 'luteal':
      return 'Days 17-28: Prepare for menstruation with complex carbs and B vitamins to support mood and energy.';
  }
}

export function getPhaseColor(phase: CyclePhase): string {
  switch (phase) {
    case 'menstrual':
      return 'text-red-600 bg-red-50';
    case 'follicular':
      return 'text-green-600 bg-green-50';
    case 'ovulatory':
      return 'text-purple-600 bg-purple-50';
    case 'luteal':
      return 'text-orange-600 bg-orange-50';
  }
}