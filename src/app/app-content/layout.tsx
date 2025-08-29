import React from 'react';
import '@/app/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { TRPCReactProvider } from '@/providers/trpc';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Chat Platform',
  description: 'Free, high-quality multi-model chat app powered by ads',
};

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TRPCReactProvider>
          <div className="flex flex-col min-h-screen">
            {/* Header with leaderboard ad */}
            <header className="sticky top-0 z-10 bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-700">
              <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <h1 className="text-xl font-bold">AI Chat Platform</h1>
                  </div>
                </div>
                {/* Leaderboard ad slot */}
                <div className="mt-3">
                  <div className="bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 rounded p-2 text-center">
                    <div className="text-xs text-gray-500 dark:text-gray-400">Leaderboard Ad (728x90)</div>
                  </div>
                </div>
              </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar with conversations list and ad slot */}
              <aside className="hidden md:block w-64 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                <div className="p-4">
                  <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    New Chat
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4">
                  <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Recent Chats</h2>
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-2 bg-gray-100 dark:bg-gray-700 rounded cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600">
                        <div className="font-medium text-sm">Conversation {i}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate">Last message preview...</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Model information section */}
                  <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Available Models</h2>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded">
                        <span>GPT-4o Mini</span>
                        <span className="bg-green-100 dark:bg-green-800 px-1.5 py-0.5 rounded text-green-800 dark:text-green-200">Free</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                        <span>GPT-4o</span>
                        <span className="bg-blue-100 dark:bg-blue-800 px-1.5 py-0.5 rounded text-blue-800 dark:text-blue-200">Pro</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                        <span>Claude 3.5 Sonnet</span>
                        <span className="bg-purple-100 dark:bg-purple-800 px-1.5 py-0.5 rounded text-purple-800 dark:text-purple-200">Pro</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-amber-50 dark:bg-amber-900/20 rounded">
                        <span>Gemini 1.5 Pro</span>
                        <span className="bg-amber-100 dark:bg-amber-800 px-1.5 py-0.5 rounded text-amber-800 dark:text-amber-200">Pro</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-red-50 dark:bg-red-900/20 rounded">
                        <span>Llama 3.1 405B</span>
                        <span className="bg-red-100 dark:bg-red-800 px-1.5 py-0.5 rounded text-red-800 dark:text-red-200">Pro</span>
                      </div>
                    </div>
                    
                    {/* Upgrade CTA */}
                    <div className="mt-4 p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white text-center">
                      <p className="text-xs font-medium">Unlock Pro Models</p>
                      <p className="text-xs opacity-90 mt-1">Ad-supported access to all models</p>
                      <button className="mt-2 text-xs bg-white text-blue-600 px-2 py-1 rounded font-medium">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Sidebar ad slot */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 rounded p-2 text-center">
                    <div className="text-xs text-gray-500 dark:text-gray-400">Sidebar Ad (300x600)</div>
                  </div>
                </div>
                
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-300">Online</span>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main content area */}
              <main className="flex-1 flex flex-col overflow-hidden">
                {children}
              </main>
            </div>
          </div>
        </TRPCReactProvider>
      </body>
    </html>
  );
}