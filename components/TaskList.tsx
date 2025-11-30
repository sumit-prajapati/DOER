import React from 'react';
import { Task } from '../types';
import { Button } from './Button';
import { CheckCircle2, Clock, Code, FileText, Image as ImageIcon, Zap } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onStart: () => void;
  onCancel: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onStart, onCancel }) => {
  const totalTime = tasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);

  const getIcon = (type?: string) => {
    switch (type) {
      case 'code': return <Code size={18} />;
      case 'image': return <ImageIcon size={18} />;
      default: return <FileText size={18} />;
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in-up">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Your Action Plan</h2>
        <p className="text-doer-muted">
          Estimated time: <span className="text-doer-accent font-bold">{totalTime} minutes</span>
        </p>
      </div>

      <div className="space-y-4">
        {tasks.map((task, idx) => (
          <div 
            key={task.id} 
            className="bg-doer-card border border-slate-700 p-6 rounded-xl shadow-lg flex flex-col md:flex-row gap-4 hover:border-doer-accent transition-colors cursor-default"
          >
            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 text-doer-accent font-bold border border-slate-700">
              {idx + 1}
            </div>
            <div className="flex-grow space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{task.title}</h3>
                <span className="flex items-center text-xs font-medium px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700 uppercase tracking-wider gap-1">
                  {getIcon(task.outputType)}
                  {task.outputType || 'Output'}
                </span>
              </div>
              <p className="text-doer-muted text-sm leading-relaxed">{task.description}</p>
              <div className="flex items-center text-xs text-slate-500 gap-1 pt-1">
                <Clock size={14} />
                <span>{task.estimatedMinutes} min</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button variant="secondary" onClick={onCancel} className="flex-1">
          Start Over
        </Button>
        <Button onClick={onStart} className="flex-1 text-lg">
          <Zap size={20} /> Enter DO Mode
        </Button>
      </div>
      
      <div className="text-center">
        <p className="text-xs text-slate-600 mt-2">
          Warning: Once you start, all distractions should be eliminated.
        </p>
      </div>
    </div>
  );
};