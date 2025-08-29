'use client';

import React, { useEffect, useState } from 'react';
import { trpc } from '@/hooks/useTrpc';

type InterstitialGateProps = {
  children: React.ReactNode;
  onGateComplete?: () => void;
};

export const InterstitialGate: React.FC<InterstitialGateProps> = ({ 
  children, 
  onGateComplete 
}) => {
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [minDuration, setMinDuration] = useState(15);
  const [timeRemaining, setTimeRemaining] = useState(15);
  const [canClose, setCanClose] = useState(false);
  
  // Check if interstitial is required
  const requestGate = trpc.interstitial.requestGate.useMutation();
  
  // Mutation to mark interstitial as complete
  const completeInterstitial = trpc.interstitial.complete.useMutation();
  
  useEffect(() => {
    const checkGate = async () => {
      try {
        const gateStatus = await requestGate.mutateAsync();
        if (gateStatus?.required) {
          setShowInterstitial(true);
          setMinDuration(gateStatus.minDurationSec || 15);
          setTimeRemaining(gateStatus.minDurationSec || 15);
        }
      } catch (error) {
        console.error('Failed to check interstitial gate:', error);
      }
    };
    
    checkGate();
  }, []);
  
  // Countdown timer
  useEffect(() => {
    if (!showInterstitial) return;
    
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setCanClose(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [showInterstitial]);
  
  const handleComplete = async () => {
    if (!canClose) return;
    
    try {
      await completeInterstitial.mutateAsync({ gateId: 'current' });
      setShowInterstitial(false);
      if (onGateComplete) onGateComplete();
    } catch (error) {
      console.error('Failed to complete interstitial:', error);
      // Still close the gate to avoid blocking the user
      setShowInterstitial(false);
      if (onGateComplete) onGateComplete();
    }
  };
  
  if (!showInterstitial) {
    return <>{children}</>;
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4">Sponsored Message</h3>
        <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded w-full h-64 flex items-center justify-center">
          <span className="text-gray-500">Video Advertisement</span>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            {timeRemaining > 0 
              ? `Ad will complete in ${timeRemaining} seconds` 
              : 'You can now continue to the app'}
          </p>
          
          <button 
            className={`w-full py-2 rounded ${
              canClose 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            onClick={handleComplete}
            disabled={!canClose}
          >
            {canClose ? 'Continue to App' : 'Please wait...'}
          </button>
        </div>
      </div>
    </div>
  );
};