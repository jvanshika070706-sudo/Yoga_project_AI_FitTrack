/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { Shell } from './components/Shell';
import { Dashboard } from './pages/Dashboard';
import { HealthAnalyzer } from './pages/HealthAnalyzer';
import { WorkoutPlanner } from './pages/WorkoutPlanner';
import { YogaWellness } from './pages/YogaWellness';
import { RiskChecker } from './pages/RiskChecker';
import { ProgressTracker } from './pages/ProgressTracker';
import { AICoach } from './pages/AICoach';
import { NutritionTracker } from './pages/NutritionTracker';
import { FitnessGames } from './pages/FitnessGames';
import { SystemOverview } from './pages/SystemOverview';
import { UserProfile } from './types';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

type ViewState = 'landing' | 'auth' | 'app';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [activePage, setActivePage] = useState('dashboard');
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // Load profile from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('fittrack_profile');
    if (saved) {
      setProfile(JSON.parse(saved));
      setView('app');
    }
  }, []);

  const handleAuthComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem('fittrack_profile', JSON.stringify(newProfile));
    setView('app');
  };

  const handleLogout = () => {
    localStorage.removeItem('fittrack_profile');
    setProfile(null);
    setView('landing');
  };

  if (view === 'landing') {
    return <LandingPage onGetStarted={() => setView('auth')} />;
  }

  if (view === 'auth') {
    return <AuthPage onBack={() => setView('landing')} onComplete={handleAuthComplete} />;
  }

  if (view === 'app' && profile) {
    return (
      <Shell 
        activePage={activePage} 
        onPageChange={setActivePage} 
        onLogout={handleLogout}
        userName={profile.name}
      >
        {activePage === 'dashboard' && (
          <Dashboard profile={profile} onNavigate={setActivePage} />
        )}
        {activePage === 'analyzer' && (
          <HealthAnalyzer profile={profile} />
        )}
        {activePage === 'workout' && (
          <WorkoutPlanner profile={profile} />
        )}
        {activePage === 'wellness' && (
          <YogaWellness />
        )}
        {activePage === 'risk' && (
          <RiskChecker onNavigate={setActivePage} />
        )}
        {activePage === 'progress' && (
          <ProgressTracker />
        )}
        {activePage === 'coach' && (
          <AICoach />
        )}
        {activePage === 'nutrition' && (
          <NutritionTracker profile={profile!} />
        )}
        {activePage === 'games' && (
          <FitnessGames />
        )}
        {activePage === 'guide' && (
          <SystemOverview />
        )}
      </Shell>
    );
  }

  return null;
}
