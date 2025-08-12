import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import type { UserProfile } from './types';

function useLocalProfile(key: string) {
  const [value, setValue] = useState<UserProfile | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw));
    } catch {}
  }, [key]);
  const set = (v: UserProfile | null) => {
    setValue(v);
    try {
      if (v === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  };
  const del = () => set(null);
  return [value, set, del] as const;
}

function App() {
  const [userProfile, setUserProfile, deleteUserProfile] = useLocalProfile('user-profile');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading check
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  const handleUpdateProfile = () => {
    deleteUserProfile();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading CycleCare...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {userProfile ? (
        <Dashboard
          userProfile={userProfile}
          onUpdateProfile={handleUpdateProfile}
        />
      ) : (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}
      <Toaster />
    </>
  );
}

export default App;
