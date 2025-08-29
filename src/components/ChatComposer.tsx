'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

interface ChatComposerProps {
  onSend: (content: string, modelKey: string) => void;
  disabled?: boolean;
  selectedModel: string;
  onModelChange: (modelKey: string) => void;
}

export function ChatComposer({ 
  onSend, 
  disabled = false,
  selectedModel,
  onModelChange
}: ChatComposerProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input, selectedModel);
      setInput('');
    }
  };

  const modelOptions = [
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini (Free)' },
    { value: 'gpt-4o', label: 'GPT-4o (Pro)' },
    { value: 'claude-3-5-sonnet', label: 'Claude 3.5 Sonnet (Pro)' },
    { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro (Pro)' },
    { value: 'llama-3.1-405b', label: 'Llama 3.1 405B (Pro)' },
  ];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message AI..."
            disabled={disabled}
            className="min-h-[60px]"
          />
        </div>
        <Button type="submit" disabled={disabled || !input.trim()}>
          Send
        </Button>
      </div>
      
      <div className="flex items-center justify-between">
        <Select value={selectedModel} onValueChange={onModelChange}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select model" />
          </SelectTrigger>
          <SelectContent>
            {modelOptions.map((model) => (
              <SelectItem key={model.value} value={model.value}>
                {model.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <div className="text-xs text-gray-500">
          {selectedModel.includes('pro') ? 'Pro model - Ad-supported' : 'Free model'}
        </div>
      </div>
    </form>
  );
}