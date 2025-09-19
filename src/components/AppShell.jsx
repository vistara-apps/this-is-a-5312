import React from 'react';
import { useApp } from '../contexts/AppContext';
import Header from './Header';
import Navigation from './Navigation';
import Dashboard from './views/Dashboard';
import ScanView from './views/ScanView';
import RewardsView from './views/RewardsView';
import LeaderboardView from './views/LeaderboardView';
import CollectionView from './views/CollectionView';

function AppShell() {
  const { state } = useApp();

  const renderCurrentView = () => {
    switch (state.currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'scan':
        return <ScanView />;
      case 'rewards':
        return <RewardsView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'collection':
        return <CollectionView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col max-w-md mx-auto">
      <Header />
      <main className="flex-1 p-4 pb-20">
        {renderCurrentView()}
      </main>
      <Navigation />
    </div>
  );
}

export default AppShell;