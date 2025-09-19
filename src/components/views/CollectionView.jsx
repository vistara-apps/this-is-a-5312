import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import Card from '../Card';
import Button from '../Button';
import { MapPin, Calendar, Clock, Truck, CheckCircle } from 'lucide-react';

function CollectionView() {
  const { state, dispatch } = useApp();
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [location, setLocation] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const handleSubmitRequest = () => {
    if (location && scheduledTime) {
      dispatch({
        type: 'ADD_PICKUP_REQUEST',
        payload: {
          location,
          scheduledTime
        }
      });
      setLocation('');
      setScheduledTime('');
      setShowRequestForm(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'assigned':
        return 'text-blue-600 bg-blue-50';
      case 'completed':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Collection Service</h2>
        <p className="text-text-secondary">Schedule pickup for your recyclables</p>
      </div>

      {!showRequestForm ? (
        <Card className="text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Truck className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Need a Pickup?</h3>
            <p className="text-text-secondary mb-4">
              Schedule a convenient time for our collectors to pick up your recyclables
            </p>
          </div>
          <Button 
            onClick={() => setShowRequestForm(true)}
            className="w-full"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Schedule Pickup
          </Button>
        </Card>
      ) : (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Schedule Pickup</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Pickup Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Preferred Time
              </label>
              <input
                type="datetime-local"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowRequestForm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitRequest}
                disabled={!location || !scheduledTime}
                className="flex-1"
              >
                Schedule
              </Button>
            </div>
          </div>
        </Card>
      )}

      {state.pickupRequests.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">Your Pickup Requests</h3>
          
          {state.pickupRequests.map((request) => (
            <Card key={request.requestId}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary font-medium">{request.location}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(request.scheduledTime).toLocaleString()}</span>
                </div>

                <div className="text-xs text-text-secondary">
                  Request ID: {request.requestId.slice(-8)}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Card className="bg-primary/5 border border-primary/20">
        <h3 className="text-lg font-semibold text-text-primary mb-3">Collection Guidelines</h3>
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 text-primary mt-0.5" />
            <span>Clean and sort recyclables by type</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 text-primary mt-0.5" />
            <span>Remove caps and labels when possible</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 text-primary mt-0.5" />
            <span>Minimum 5kg for pickup service</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 text-primary mt-0.5" />
            <span>Be available during scheduled time</span>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-3">Collection Map</h3>
        <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center text-text-secondary">
            <MapPin className="w-8 h-8 mx-auto mb-2" />
            <p>Interactive map coming soon</p>
            <p className="text-sm">Track your collector in real-time</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default CollectionView;