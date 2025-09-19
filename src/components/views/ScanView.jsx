import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import Card from '../Card';
import Button from '../Button';
import { Camera, Package, CheckCircle, X } from 'lucide-react';

const mockItems = [
  { id: 'plastic-bottle', name: 'Plastic Bottle', type: 'Plastic', tokens: 5 },
  { id: 'aluminum-can', name: 'Aluminum Can', type: 'Metal', tokens: 8 },
  { id: 'glass-jar', name: 'Glass Jar', type: 'Glass', tokens: 10 },
  { id: 'cardboard-box', name: 'Cardboard Box', type: 'Paper', tokens: 3 },
  { id: 'newspaper', name: 'Newspaper', type: 'Paper', tokens: 2 }
];

function ScanView() {
  const { dispatch } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedItem, setScannedItem] = useState(null);
  const [weight, setWeight] = useState('');

  const simulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const randomItem = mockItems[Math.floor(Math.random() * mockItems.length)];
      setScannedItem(randomItem);
      setIsScanning(false);
    }, 2000);
  };

  const confirmRecycling = () => {
    if (scannedItem && weight) {
      dispatch({
        type: 'ADD_RECYCLING_EVENT',
        payload: {
          itemId: scannedItem.id,
          itemName: scannedItem.name,
          quantity: 1,
          weightEstimate: parseFloat(weight),
          rewardEarned: scannedItem.tokens
        }
      });
      setScannedItem(null);
      setWeight('');
      dispatch({ type: 'SET_VIEW', payload: 'dashboard' });
    }
  };

  const resetScan = () => {
    setScannedItem(null);
    setWeight('');
    setIsScanning(false);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Scan to Recycle</h2>
        <p className="text-text-secondary">Point your camera at a recyclable item</p>
      </div>

      {!scannedItem && !isScanning && (
        <Card className="text-center">
          <div className="mb-6">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="w-16 h-16 text-primary" />
            </div>
            <p className="text-text-secondary mb-4">Position the item in your camera view</p>
          </div>
          <Button onClick={simulateScan} className="w-full">
            <Camera className="w-5 h-5 mr-2" />
            Start Scanning
          </Button>
        </Card>
      )}

      {isScanning && (
        <Card className="text-center">
          <div className="mb-6">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Package className="w-16 h-16 text-primary" />
            </div>
            <p className="text-text-primary font-medium">Scanning item...</p>
            <p className="text-text-secondary">Please hold steady</p>
          </div>
        </Card>
      )}

      {scannedItem && (
        <Card>
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">Item Identified!</h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-text-primary">{scannedItem.name}</h4>
                <p className="text-sm text-text-secondary">{scannedItem.type}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-secondary">Reward</p>
                <p className="font-semibold text-primary">+{scannedItem.tokens} tokens</p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Estimated Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="0.5"
            />
          </div>

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={resetScan}
              className="flex-1"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button
              onClick={confirmRecycling}
              disabled={!weight}
              className="flex-1"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Confirm
            </Button>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-3">Quick Tips</h3>
        <div className="space-y-2 text-sm text-text-secondary">
          <p>• Clean items before scanning for better recognition</p>
          <p>• Ensure good lighting for accurate identification</p>
          <p>• Check for recycling symbols on packaging</p>
        </div>
      </Card>
    </div>
  );
}

export default ScanView;