import React from 'react';
import { useApp } from '../../contexts/AppContext';
import Card from '../Card';
import Button from '../Button';
import { TrendingUp, Calendar, Award, ScanLine } from 'lucide-react';

function Dashboard() {
  const { state, dispatch } = useApp();

  const stats = [
    {
      icon: Award,
      label: 'Total Tokens',
      value: state.user.tokenBalance,
      color: 'text-accent'
    },
    {
      icon: TrendingUp,
      label: 'Items Recycled',
      value: state.recyclingEvents.length,
      color: 'text-primary'
    },
    {
      icon: Calendar,
      label: 'This Month',
      value: state.recyclingEvents.filter(event => {
        const eventDate = new Date(event.timestamp);
        const now = new Date();
        return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
      }).length,
      color: 'text-blue-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Welcome back, {state.user.name}!</h2>
        <p className="text-text-secondary">Ready to make a positive impact today?</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} variant="elevated">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${stat.color.replace('text-', 'bg-')}/10`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                  <p className="text-xl font-semibold text-text-primary">{stat.value}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="text-center">
        <div className="mb-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <ScanLine className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Start Recycling</h3>
          <p className="text-text-secondary mb-4">Scan items to earn tokens and help the environment</p>
        </div>
        <Button 
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'scan' })}
          className="w-full"
        >
          Scan Item Now
        </Button>
      </Card>

      {state.recyclingEvents.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {state.recyclingEvents.slice(0, 3).map((event) => (
              <div key={event.eventId} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-text-primary">{event.itemName}</p>
                  <p className="text-sm text-text-secondary">
                    {new Date(event.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-primary">+{event.rewardEarned} tokens</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

export default Dashboard;