'use client';

import React, { useState } from 'react';
import { ChatComposer } from '@/components/ChatComposer';
import { MessageBubble } from '@/components/MessageBubble';
import { AdSlot } from '@/components/AdSlot';
import { InterstitialGate } from '@/components/InterstitialGate';
import { trpc } from '@/hooks/useTrpc';
import { ChatMessage, ModelKey } from '@/types/ai';

interface Message extends Omit<ChatMessage, 'model'> {
  id: string;
  model?: ModelKey;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hello! How can I help you today? Please select a model below to get started.' },
  ]);
  
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini');
  const [streamId, setStreamId] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  
  // tRPC mutation for sending messages
  const chatSend = trpc.chat.send.useMutation();
  
  // tRPC subscription for streaming responses
  const chatStream = trpc.chat.stream.useSubscription(
    { streamId: streamId || '' },
    {
      enabled: !!streamId,
      onData: (data) => {
        // Update the last assistant message with streamed content
        setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage.role === 'assistant') {
            return [
              ...prev.slice(0, -1),
              { ...lastMessage, content: lastMessage.content + data },
            ];
          }
          return prev;
        });
      },
      onComplete: () => {
        setIsStreaming(false);
      },
    }
  );

  const handleSendMessage = async (content: string, modelKey: string) => {
    // Add user message
    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    
    try {
      // Send request to AI
      const response = await chatSend.mutateAsync({
        conversationId: 'conv-' + Date.now(),
        messages: [...messages.map(m => ({ role: m.role, content: m.content })), { role: 'user', content }],
        modelKey: modelKey,
        temperature: 0.7,
      });
      
      // Add empty assistant message for streaming
      const newAssistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '',
        model: modelKey as ModelKey,
      };
      
      setMessages(prev => [...prev, newAssistantMessage]);
      setStreamId(response.streamId);
      setIsStreaming(true);
    } catch (error) {
      console.error('Failed to send message:', error);
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request.',
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  // Calculate total tokens used in conversation
  const calculateTotalTokens = () => {
    return messages.reduce((total, message) => {
      // Estimate tokens based on content length (rough approximation)
      const tokenEstimate = message.content.split(' ').length;
      return total + tokenEstimate;
    }, 0);
  };

  const totalTokens = calculateTotalTokens();

  return (
    <InterstitialGate>
      <div className="flex flex-col h-full">
        {/* Model info bar */}
        <div className="bg-blue-50 dark:bg-blue-900/30 border-b border-blue-200 dark:border-blue-800 px-4 py-2 text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-medium">Current Model:</span>
              <span className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">
                {selectedModel}
              </span>
            </div>
            <div className="text-blue-700 dark:text-blue-300">
              {selectedModel.includes('pro') ? 'Pro model - Ad-supported' : 'Free model'}
            </div>
          </div>
        </div>
        
        {/* Messages area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((message, index) => (
            <React.Fragment key={message.id}>
              <MessageBubble message={message} />
              {/* Insert inline ad based on token usage and message count */}
              {message.role === 'assistant' && (
                (() => {
                  // Show ad every 3 assistant messages or every 300 tokens, whichever comes first
                  const messageInterval = (index + 1) % 3 === 0;
                  const tokenInterval = totalTokens > 0 && totalTokens % 300 < 50; // When tokens cross a 300 threshold
                  
                  if (messageInterval || tokenInterval) {
                    return (
                      <div className="my-4">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex justify-between">
                          <span>Advertisement</span>
                          <span>{totalTokens} tokens used</span>
                        </div>
                        <AdSlot slot="inline" size="728x90" tokenCount={totalTokens} />
                      </div>
                    );
                  }
                  return null;
                })()
              )}
            </React.Fragment>
          ))}
        </div>
        
        {/* Composer area */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <div className="mb-2 text-xs text-gray-500 dark:text-gray-400">
            Total tokens used: {totalTokens} | Ad frequency: Based on usage
          </div>
          <ChatComposer 
            onSend={handleSendMessage} 
            disabled={isStreaming || chatSend.isPending}
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
          />
          {(isStreaming || chatSend.isPending) && (
            <div className="text-center text-sm text-gray-500 mt-2">
              {chatSend.isPending ? 'Sending...' : 'AI is typing...'}
            </div>
          )}
        </div>
      </div>
    </InterstitialGate>
  );
}