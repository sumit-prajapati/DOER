import React, { useState } from 'react';
import { Task } from '../types';
import { Button } from './Button';
import { Send, Upload } from 'lucide-react';

interface ProofSubmissionProps {
  task: Task;
  onSubmit: (proof: string) => void;
  isEvaluating: boolean;
}

export const ProofSubmission: React.FC<ProofSubmissionProps> = ({ task, onSubmit, isEvaluating }) => {
  const [proof, setProof] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (proof.trim()) {
      onSubmit(proof);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Proof of Work</h2>
        <p className="text-doer-muted">
          Paste your output below. If it's a file, describe what you did or paste the content.
          <br/>The AI Coach will evaluate your work.
        </p>
      </div>

      <div className="bg-doer-card p-6 rounded-xl border border-slate-700 shadow-xl">
         <div className="mb-4 text-sm text-slate-400 border-b border-slate-700 pb-2">
            Task: <span className="text-white font-medium">{task.title}</span>
         </div>
         
         <form onSubmit={handleSubmit}>
            <textarea
              value={proof}
              onChange={(e) => setProof(e.target.value)}
              placeholder="Paste your text draft, code snippet, or description of the work created here..."
              className="w-full h-64 bg-slate-900 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-600 focus:outline-none focus:border-doer-accent focus:ring-1 focus:ring-doer-accent font-mono text-sm resize-none"
            />
            
            <div className="mt-4 flex items-center justify-between">
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Upload size={12} />
                <span>Text-based submission only</span>
              </div>
              <Button type="submit" disabled={!proof.trim()} isLoading={isEvaluating}>
                Submit for Review <Send size={18} />
              </Button>
            </div>
         </form>
      </div>
    </div>
  );
};