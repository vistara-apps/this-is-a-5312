import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { usePaymentContext } from '../../hooks/usePaymentContext';
import Card from '../Card';
import Button from '../Button';
import { Gift, Smartphone, Coins, ExternalLink, Wallet } from 'lucide-react';

const rewardOptions = [
  {
    id: 'airtime-10',
    name: 'Airtime Top-up',
    description: '$10 mobile credit',
    cost: 100,
    icon: Smartphone,
    type: 'airtime'
  },
  {
    id: 'airtime-25',
    name: 'Airtime Top-up',
    description: '$25 mobile credit',
    cost: 250,
    icon: Smartphone,
    type: 'airtime'
  },
  {
    id: 'tokens-50',
    name: 'Digital Tokens',
    description: '50 bonus tokens',
    cost: 200,
    icon: Coins,
    type: 'tokens'
  },
  {
    id: 'wallet-reward',
    name: 'Wallet Reward',
    description: 'Claim crypto reward',
    cost: 500,
    icon: Wallet,
    type: 'crypto'
  }
];

function RewardsView() {
  const { state, dispatch } = useApp();
  const { createSession, isWalletReady } = usePaymentContext();
  const [processingReward, setProcessingReward] = useState(null);

  const handleRewardClaim = async (reward) => {
    if (state.user.tokenBalance < reward.cost) {
      alert('Insufficient tokens for this reward!');
      return;
    }

    setProcessingReward(reward.id);

    try {
      if (reward.type === 'crypto' && isWalletReady) {
        // Process crypto reward through wallet
        await createSession(`$${(reward.cost * 0.001).toFixed(3)}`);
        alert('Crypto reward claimed successfully!');
      } else if (reward.type === 'airtime') {
        // Simulate airtime top-up
        await new Promise(resolve => setTimeout(resolve, 2000));
        alert(`Airtime top-up successful! ${reward.description} added to your account.`);
      } else if (reward.type === 'tokens') {
        // Add bonus tokens directly
        dispatch({ 
          type: 'UPDATE_TOKEN_BALANCE', 
          payload: state.user.tokenBalance + 50 - reward.cost 
        });
        alert('Bonus tokens added to your account!');
        setProcessingReward(null);
        return;
      }

      // Deduct tokens for successful redemption
      dispatch({ 
        type: 'UPDATE_TOKEN_BALANCE', 
        payload: state.user.tokenBalance - reward.cost 
      });

    } catch (error) {
      console.error('Reward claim failed:', error);
      alert('Failed to claim reward. Please try again.');
    }

    setProcessingReward(null);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Rewards Center</h2>
        <p className="text-text-secondary">Redeem your tokens for amazing rewards</p>
      </div>

      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Coins className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Available Tokens</p>
              <p className="text-xl font-semibold text-text-primary">{state.user.tokenBalance}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-primary">Available Rewards</h3>
        
        {rewardOptions.map((reward) => (
          <Card key={reward.id} variant="elevated">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <reward.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary">{reward.name}</h4>
                  <p className="text-sm text-text-secondary">{reward.description}</p>
                  <p className="text-sm font-medium text-accent">{reward.cost} tokens</p>
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => handleRewardClaim(reward)}
                disabled={
                  state.user.tokenBalance < reward.cost || 
                  processingReward === reward.id ||
                  (reward.type === 'crypto' && !isWalletReady)
                }
                className="ml-3"
              >
                {processingReward === reward.id ? (
                  'Processing...'
                ) : state.user.tokenBalance < reward.cost ? (
                  'Insufficient'
                ) : (
                  'Claim'
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {!isWalletReady && (
        <Card className="bg-accent/5 border border-accent/20">
          <div className="flex items-start space-x-3">
            <Wallet className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <h4 className="font-medium text-text-primary">Connect Wallet for Crypto Rewards</h4>
              <p className="text-sm text-text-secondary mt-1">
                Connect your wallet to access cryptocurrency reward options and enhanced features.
              </p>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-3">How to Earn More Tokens</h3>
        <div className="space-y-2 text-sm text-text-secondary">
          <p>• Recycle more items daily (+2-10 tokens per item)</p>
          <p>• Climb the leaderboard for bonus rewards</p>
          <p>• Refer friends to earn bonus tokens</p>
          <p>• Complete daily recycling challenges</p>
        </div>
      </Card>
    </div>
  );
}

export default RewardsView;