import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useApp } from '../contexts/AppContext';
import { Coins, Recycle } from 'lucide-react';

function Header() {
  const { state } = useApp();

  return (
    <header className="bg-surface shadow-card p-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Recycle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-text-primary">RecycleRewards+</h1>
          <p className="text-xs text-text-secondary">Turn trash into treasure</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1 bg-accent/10 px-3 py-1 rounded-lg">
          <Coins className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-text-primary">{state.user.tokenBalance}</span>
        </div>
        <div className="scale-75">
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}

export default Header;