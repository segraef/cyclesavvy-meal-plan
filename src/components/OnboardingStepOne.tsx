import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, CalendarDays, Clock } from '@phosphor-icons/react';
import type { UserProfile } from '@/types';

interface OnboardingStepOneProps {
  profile: Partial<UserProfile>;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

export function OnboardingStepOne({ profile, updateProfile }: OnboardingStepOneProps) {
  const today = new Date().toISOString().split('T')[0];
  const threeMonthsAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="w-5 h-5 text-primary" />
            Last Period Information
          </CardTitle>
          <CardDescription>
            We use this to calculate your current cycle phase and provide personalized recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="lastPeriodStart" className="text-sm font-medium">
              When did your last period start? *
            </Label>
            <Input
              id="lastPeriodStart"
              type="date"
              value={profile.lastPeriodStart || ''}
              onChange={(e) => updateProfile({ lastPeriodStart: e.target.value })}
              max={today}
              min={threeMonthsAgo}
              className="w-full"
              required
            />
            {profile.lastPeriodStart && (
              <p className="text-xs text-muted-foreground">
                That was {Math.floor((new Date().getTime() - new Date(profile.lastPeriodStart).getTime()) / (1000 * 60 * 60 * 24))} days ago
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarDays className="w-5 h-5 text-secondary" />
              Cycle Length
            </CardTitle>
            <CardDescription>
              How many days is your typical cycle?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="averageCycleLength" className="text-sm font-medium">
                Average cycle length (days)
              </Label>
              <Input
                id="averageCycleLength"
                type="number"
                min="21"
                max="40"
                value={profile.averageCycleLength || ''}
                onChange={(e) => updateProfile({ averageCycleLength: parseInt(e.target.value) || 28 })}
                placeholder="28"
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Typical range: 21-40 days (28 is average)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="w-5 h-5 text-accent" />
              Period Length
            </CardTitle>
            <CardDescription>
              How many days does your period typically last?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="averagePeriodLength" className="text-sm font-medium">
                Average period length (days)
              </Label>
              <Input
                id="averagePeriodLength"
                type="number"
                min="2"
                max="10"
                value={profile.averagePeriodLength || ''}
                onChange={(e) => updateProfile({ averagePeriodLength: parseInt(e.target.value) || 5 })}
                placeholder="5"
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Typical range: 2-10 days (5 is average)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
        <h4 className="font-medium text-secondary mb-2">Why we need this information</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Calculate your current menstrual cycle phase</li>
          <li>• Recommend foods that support your hormonal needs</li>
          <li>• Predict when you'll need extra iron or comfort foods</li>
          <li>• All data stays private and secure on your device</li>
        </ul>
      </div>
    </div>
  );
}