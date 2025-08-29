'use client';

import React, { useEffect, useState, useRef } from 'react';
import { trpc } from '@/hooks/useTrpc';

type AdSlotProps = {
  slot: 'leaderboard' | 'sidebar' | 'inline' | 'interstitial';
  size: string;
  tokenCount?: number; // Optional token count for targeting
};

export const AdSlot: React.FC<AdSlotProps> = ({ slot, size, tokenCount }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [adContent, setAdContent] = useState<string | null>(null);
  const [campaignId, setCampaignId] = useState<string | null>(null);
  const adRef = useRef<HTMLDivElement>(null);
  
  // tRPC query to get ad content
  const { data, isLoading: isAdLoading, isError } = trpc.ads.getSlot.useQuery(
    { 
      slot, 
      size,
      context: tokenCount ? { tokenCount } : undefined
    },
    { 
      enabled: slot !== 'interstitial', // Don't load interstitial ads automatically
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
  
  // tRPC mutation to track ad events
  const adEvent = trpc.ads.event.useMutation();
  
  useEffect(() => {
    if (data) {
      setAdContent(data.creativeHtml || null);
      setCampaignId(data.campaignId || null);
      setIsLoading(false);
    }
  }, [data]);
  
  useEffect(() => {
    if (isError) {
      setError(true);
      setIsLoading(false);
    }
  }, [isError]);
  
  // Track impression when ad is loaded
  useEffect(() => {
    if (data?.campaignId) {
      adEvent.mutate({
        slot,
        type: 'impression',
        campaignId: data.campaignId,
      });
    }
  }, [data?.campaignId, slot, adEvent]);
  
  // Handle viewability tracking with IntersectionObserver
  useEffect(() => {
    if (!adContent || !campaignId || !adRef.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Ad is visible, track viewability after 1 second
            const timer = setTimeout(() => {
              adEvent.mutate({
                slot,
                type: 'viewable',
                campaignId,
              });
            }, 1000);
            
            // Stop observing after tracking
            observer.unobserve(entry.target);
            return () => clearTimeout(timer);
          }
        });
      },
      { threshold: 0.5 } // 50% of ad needs to be visible
    );
    
    if (adRef.current) {
      observer.observe(adRef.current);
    }
    
    return () => {
      if (adRef.current) {
        observer.unobserve(adRef.current);
      }
    };
  }, [adContent, campaignId, slot, adEvent]);

  if (slot === 'interstitial') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
          <h3 className="text-lg font-semibold mb-4">Advertisement</h3>
          <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded w-full h-64 flex items-center justify-center">
            <span className="text-gray-500">Interstitial Ad ({size})</span>
          </div>
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            This ad supports free AI access
          </div>
          <button 
            className="mt-4 w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => {
              adEvent.mutate({
                slot,
                type: 'complete',
              });
            }}
          >
            Close Ad
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={adRef} className="w-full">
      {isAdLoading || isLoading ? (
        <div className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded w-full h-24" />
      ) : error || isError ? (
        <div className="bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 rounded p-4 text-center">
          <p className="text-gray-500 dark:text-gray-400">Ad failed to load</p>
        </div>
      ) : adContent ? (
        <div 
          className="bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 rounded p-2"
          dangerouslySetInnerHTML={{ __html: adContent }}
        />
      ) : (
        <div className="bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 rounded p-2 text-center">
          <div className="text-xs text-gray-500 dark:text-gray-400 flex justify-between">
            <span>{slot} Ad ({size})</span>
            <span>{tokenCount ? `${tokenCount} tokens` : ''}</span>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded w-full h-24 flex items-center justify-center mt-1">
            <span className="text-gray-500">Advertisement</span>
          </div>
          <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            This ad supports free AI access
          </div>
        </div>
      )}
    </div>
  );
};