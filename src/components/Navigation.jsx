import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Home, ScanLine, Gift, Trophy, Truck } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: Home, label: 'Home' },
  { id: 'scan', icon: ScanLine, label: 'Scan' },
  { id: 'rewards', icon: Gift, label: 'Rewards' },
  { id: 'leaderboard', icon: Trophy, label: 'Rank' },
  { id: 'collection', icon: Truck, label: 'Pickup' }
];

function Navigation() {
  const { state, dispatch } = useApp();

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-surface border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => dispatch({ type: 'SET_VIEW', payload: id })}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              state.currentView === id
                ? 'text-primary bg-primary/10'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;