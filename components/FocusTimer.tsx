import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { Button } from './Button';
import { AlertTriangle, CheckCircle, Pause, Play } from 'lucide-react';

interface FocusTimerProps {
  task: Task;
  onComplete: () => void;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({ task, onComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState(task.estimatedMinutes * 60);
  const [isActive, setIsActive] = useState(true);
  const [isOvertime, setIsOvertime] = useState(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive) {
      interval = window.setInterval(() => {
        if (secondsLeft > 0) {
          setSecondsLeft((prev) => prev - 1);
        } else {
          setIsOvertime(true);
          // In overtime, we count UP (negative relative to initial, but functionally we just track "overtime")
          // For simplicity in this UI, we just stay at 0 or show "Overtime"
          setSecondsLeft((prev) => prev - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const formatTime = (totalSeconds: number) => {
    const isNeg = totalSeconds < 0;
    const absSeconds = Math.abs(totalSeconds);
    const m = Math.floor(absSeconds / 60);
    const s = absSeconds % 60;
    return `${isNeg ? '+' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = Math.min(100, Math.max(0, (secondsLeft / (task.estimatedMinutes * 60)) * 100));

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-pulse-slow">
      <div className="text-center space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/30 text-red-400 border border-red-900/50 text-sm mb-4">
          <AlertTriangle size={14} /> NO RESEARCH ALLOWED
        </div>
        <h2 className="text-2xl font-bold text-doer-muted">Current Focus</h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">{task.title}</h1>
        <p className="text-slate-400 text-lg">{task.description}</p>
      </div>

      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Ring SVG */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="160"
            cy="160"
            r="140"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            className="text-slate-800"
          />
          <circle
            cx="160"
            cy="160"
            r="140"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={2 * Math.PI * 140}
            strokeDashoffset={2 * Math.PI * 140 * ((100 - progress) / 100)}
            className={`${isOvertime ? 'text-red-500' : 'text-doer-accent'} transition-all duration-1000 ease-linear`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-6xl font-mono font-bold ${isOvertime ? 'text-red-500' : 'text-white'}`}>
              {formatTime(secondsLeft)}
            </span>
            {isOvertime && <span className="text-red-400 font-bold mt-2 animate-bounce">OVERTIME</span>}
        </div>
      </div>

      <div className="flex gap-4">
        <Button variant="secondary" onClick={() => setIsActive(!isActive)}>
          {isActive ? <Pause size={20} /> : <Play size={20} />}
        </Button>
        <Button onClick={onComplete} variant="primary" className="px-8 text-lg">
          <CheckCircle size={20} /> I'm Done
        </Button>
      </div>
    </div>
  );
};