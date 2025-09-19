import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    userId: 'user-123',
    name: 'John Doe',
    email: 'john@example.com',
    tokenBalance: 150,
    rewardHistory: []
  },
  recyclingEvents: [],
  leaderboard: [
    { id: 1, name: 'Sarah Green', tokens: 890, rank: 1 },
    { id: 2, name: 'Mike Eco', tokens: 745, rank: 2 },
    { id: 3, name: 'Lisa Planet', tokens: 620, rank: 3 },
    { id: 4, name: 'John Doe', tokens: 150, rank: 4 },
    { id: 5, name: 'Anna Earth', tokens: 95, rank: 5 }
  ],
  currentView: 'dashboard',
  scanningItem: null,
  pickupRequests: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'ADD_RECYCLING_EVENT':
      const newEvent = {
        eventId: Date.now().toString(),
        userId: state.user.userId,
        itemId: action.payload.itemId,
        itemName: action.payload.itemName,
        quantity: action.payload.quantity,
        weightEstimate: action.payload.weightEstimate,
        verificationStatus: 'verified',
        rewardEarned: action.payload.rewardEarned,
        timestamp: new Date().toISOString()
      };
      return {
        ...state,
        recyclingEvents: [newEvent, ...state.recyclingEvents],
        user: {
          ...state.user,
          tokenBalance: state.user.tokenBalance + action.payload.rewardEarned,
          rewardHistory: [newEvent, ...state.user.rewardHistory]
        }
      };
    case 'SET_SCANNING_ITEM':
      return { ...state, scanningItem: action.payload };
    case 'ADD_PICKUP_REQUEST':
      const newRequest = {
        requestId: Date.now().toString(),
        userId: state.user.userId,
        location: action.payload.location,
        status: 'pending',
        assignedCollectorId: null,
        scheduledTime: action.payload.scheduledTime
      };
      return {
        ...state,
        pickupRequests: [newRequest, ...state.pickupRequests]
      };
    case 'UPDATE_TOKEN_BALANCE':
      return {
        ...state,
        user: {
          ...state.user,
          tokenBalance: action.payload
        }
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}