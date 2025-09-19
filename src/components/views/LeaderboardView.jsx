import React from 'react';
import { useApp } from '../../contexts/AppContext';
import Card from '../Card';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

function LeaderboardView() {
  const { state } = useApp();

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-400" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center text-text-secondary font-semibold">{rank}</div>;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-50 border-yellow-200';
      case 2:
        return 'bg-gray-50 border-gray-200';
      case 3:
        return 'bg-orange-50 border-orange-200';
      default:
        return 'bg-white border-gray-200';
    }
  };

  const userRank = state.leaderboard.find(user => user.name === state.user.name);

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Leaderboard</h2>
        <p className="text-text-secondary">See how you rank among eco-warriors</p>
      </div>

      {userRank && (
        <Card className={`border-2 ${getRankColor(userRank.rank)}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getRankIcon(userRank.rank)}
              <div>
                <p className="font-semibold text-text-primary">{userRank.name} (You)</p>
                <p className="text-sm text-text-secondary">Your current position</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-primary">{userRank.tokens}</p>
              <p className="text-sm text-text-secondary">tokens</p>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-text-primary flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-primary" />
          Top Recyclers
        </h3>
        
        {state.leaderboard.map((user) => (
          <Card 
            key={user.id} 
            className={`${getRankColor(user.rank)} ${user.name === state.user.name ? 'ring-2 ring-primary ring-opacity-50' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getRankIcon(user.rank)}
                <div>
                  <p className={`font-semibold ${user.name === state.user.name ? 'text-primary' : 'text-text-primary'}`}>
                    {user.name}
                    {user.name === state.user.name && <span className="text-xs ml-2 bg-primary text-white px-2 py-0.5 rounded-full">YOU</span>}
                  </p>
                  <p className="text-sm text-text-secondary">Rank #{user.rank}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-primary">{user.tokens}</p>
                <p className="text-sm text-text-secondary">tokens</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-primary/5 border border-primary/20">
        <h3 className="text-lg font-semibold text-text-primary mb-3">Monthly Challenge</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Goal: 500 tokens</span>
            <span className="font-semibold text-primary">{Math.min(state.user.tokenBalance, 500)}/500</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-slow"
              style={{ width: `${Math.min((state.user.tokenBalance / 500) * 100, 100)}%` }}
            ></div>
          </div>
          <p className="text-sm text-text-secondary">
            {state.user.tokenBalance >= 500 
              ? '🎉 Challenge completed! Great job!' 
              : `${500 - state.user.tokenBalance} more tokens to complete this month's challenge`
            }
          </p>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-3">Ranking System</h3>
        <div className="space-y-2 text-sm text-text-secondary">
          <p>• Rankings update daily based on total tokens earned</p>
          <p>• Bonus rewards for top 3 positions each month</p>
          <p>• Special badges for consecutive ranking achievements</p>
          <p>• Share your rank to inspire others!</p>
        </div>
      </Card>
    </div>
  );
}

export default LeaderboardView;