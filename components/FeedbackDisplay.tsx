import React from 'react';
import { Evaluation } from '../types';
import { Button } from './Button';
import { ArrowRight, ThumbsUp, TrendingUp, Zap } from 'lucide-react';

interface FeedbackDisplayProps {
  evaluation: Evaluation;
  onNext: () => void;
  isLastTask: boolean;
}

export const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ evaluation, onNext, isLastTask }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center">
        <div className="inline-block p-4 rounded-full bg-slate-800 border-4 border-slate-700 mb-4 shadow-2xl relative">
            <span className={`text-4xl font-bold ${evaluation.score >= 80 ? 'text-doer-success' : evaluation.score >= 60 ? 'text-doer-warning' : 'text-red-500'}`}>
                {evaluation.score}
            </span>
            <span className="text-xs text-slate-500 absolute -bottom-6 left-1/2 transform -translate-x-1/2">SCORE</span>
        </div>
        <h2 className="text-3xl font-bold text-white mt-4">Work Evaluated</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-doer-card border border-slate-700 rounded-xl p-6 shadow-lg">
           <div className="flex items-center gap-2 mb-4 text-doer-success">
             <ThumbsUp size={20} />
             <h3 className="font-bold uppercase tracking-wider text-sm">Strengths</h3>
           </div>
           <ul className="space-y-2">
             {evaluation.strengths.map((s, i) => (
               <li key={i} className="flex gap-2 text-slate-300 text-sm">
                 <span className="text-doer-success mt-1">•</span> {s}
               </li>
             ))}
           </ul>
        </div>

        {/* Improvements */}
        <div className="bg-doer-card border border-slate-700 rounded-xl p-6 shadow-lg">
           <div className="flex items-center gap-2 mb-4 text-doer-warning">
             <TrendingUp size={20} />
             <h3 className="font-bold uppercase tracking-wider text-sm">Improvements</h3>
           </div>
           <ul className="space-y-2">
             {evaluation.improvements.map((s, i) => (
               <li key={i} className="flex gap-2 text-slate-300 text-sm">
                 <span className="text-doer-warning mt-1">•</span> {s}
               </li>
             ))}
           </ul>
        </div>
      </div>

      {/* Next Step */}
      <div className="bg-slate-800/50 border border-doer-accent/30 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="bg-doer-accent/20 p-3 rounded-lg text-doer-accent">
            <Zap size={24} />
        </div>
        <div className="flex-grow">
            <h4 className="text-sm font-bold text-doer-accent uppercase mb-1">Recommended Next Step</h4>
            <p className="text-white">{evaluation.nextStep}</p>
        </div>
      </div>

      <div className="flex justify-center pt-6">
        <Button onClick={onNext} className="w-full md:w-auto text-lg px-12">
          {isLastTask ? 'Finish Session' : 'Next Task'} <ArrowRight size={20} />
        </Button>
      </div>
    </div>
  );
};