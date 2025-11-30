import React, { useState } from 'react';
import { Button } from './Button';
import { Target, ArrowRight } from 'lucide-react';

interface GoalInputProps {
  onSubmit: (goal: string) => void;
  isLoading: boolean;
}

export const GoalInput: React.FC<GoalInputProps> = ({ onSubmit, isLoading }) => {
  const [goal, setGoal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal.trim()) {
      onSubmit(goal);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in">
      <div className="p-4 bg-doer-card rounded-full inline-block mb-4 shadow-xl border border-slate-700">
        <Target size={48} className="text-doer-accent" />
      </div>
      
      <div className="max-w-xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          What will you <span className="text-doer-accent">produce</span> today?
        </h1>
        <p className="text-doer-muted text-lg">
          Stop consuming. Start creating. Enter your goal and we'll break it down into actionable outputs.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4">
        <div className="relative group">
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g., Prepare for job interview, Write a blog post, Learn React Hooks..."
            className="w-full p-6 text-xl bg-doer-card border-2 border-slate-700 rounded-xl focus:border-doer-accent focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all text-white placeholder-slate-600 shadow-2xl"
            autoFocus
          />
        </div>
        
        <div className="flex justify-center pt-4">
          <Button 
            type="submit" 
            className="w-full text-lg" 
            disabled={!goal.trim()} 
            isLoading={isLoading}
          >
            Generate Action Plan <ArrowRight size={20} />
          </Button>
        </div>
      </form>
    </div>
  );
};