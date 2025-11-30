import React, { useState, useEffect } from 'react';
import { AppStep, Task, Evaluation, Session, UserStats } from './types';
import { generateActionPlan, evaluateProofOfWork } from './services/geminiService';
import { saveSession, getHistory, getStats } from './services/storageService';
import { GoalInput } from './components/GoalInput';
import { TaskList } from './components/TaskList';
import { FocusTimer } from './components/FocusTimer';
import { ProofSubmission } from './components/ProofSubmission';
import { FeedbackDisplay } from './components/FeedbackDisplay';
import { Dashboard } from './components/Dashboard';
import { BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.DASHBOARD);
  const [goal, setGoal] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [evaluations, setEvaluations] = useState<Record<string, Evaluation>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<Session[]>([]);
  const [stats, setStats] = useState<UserStats>({ totalSessions: 0, totalOutputStreak: 0, lastActiveDate: null });

  // Load initial data
  useEffect(() => {
    setHistory(getHistory());
    setStats(getStats());
  }, []);

  const handleGoalSubmit = async (inputGoal: string) => {
    setGoal(inputGoal);
    setIsLoading(true);
    try {
      const generatedTasks = await generateActionPlan(inputGoal);
      setTasks(generatedTasks);
      setStep(AppStep.PLANNING);
    } catch (error) {
      alert("Failed to generate plan. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const startSession = () => {
    setCurrentTaskIndex(0);
    setEvaluations({});
    setStep(AppStep.DO_MODE);
  };

  const handleTaskComplete = () => {
    setStep(AppStep.PROOF_SUBMISSION);
  };

  const handleProofSubmit = async (proof: string) => {
    setIsLoading(true);
    const currentTask = tasks[currentTaskIndex];
    try {
      const evaluation = await evaluateProofOfWork(currentTask, proof);
      setEvaluations(prev => ({ ...prev, [currentTask.id]: evaluation }));
      setStep(AppStep.FEEDBACK);
    } catch (error) {
      alert("Failed to evaluate proof. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNextTask = () => {
    if (currentTaskIndex < tasks.length - 1) {
      setCurrentTaskIndex(prev => prev + 1);
      setStep(AppStep.DO_MODE);
    } else {
      // Session Complete
      finishSession();
    }
  };

  const finishSession = () => {
    const session: Session = {
      id: `session-${Date.now()}`,
      goal,
      date: new Date().toISOString(),
      tasks,
      completedTasks: tasks.length,
      durationMinutes: tasks.reduce((acc, t) => acc + t.estimatedMinutes, 0), // simplified
      evaluations
    };
    
    saveSession(session);
    setHistory(getHistory()); // Refresh
    setStats(getStats());
    setStep(AppStep.DASHBOARD);
  };

  const renderContent = () => {
    switch (step) {
      case AppStep.DASHBOARD:
        return (
          <Dashboard 
            stats={stats} 
            history={history} 
            onNewSession={() => setStep(AppStep.GOAL_INPUT)} 
          />
        );
      case AppStep.GOAL_INPUT:
        return <GoalInput onSubmit={handleGoalSubmit} isLoading={isLoading} />;
      case AppStep.PLANNING:
        return (
          <TaskList 
            tasks={tasks} 
            onStart={startSession} 
            onCancel={() => setStep(AppStep.GOAL_INPUT)} 
          />
        );
      case AppStep.DO_MODE:
        return (
          <FocusTimer 
            task={tasks[currentTaskIndex]} 
            onComplete={handleTaskComplete} 
          />
        );
      case AppStep.PROOF_SUBMISSION:
        return (
          <ProofSubmission 
            task={tasks[currentTaskIndex]} 
            onSubmit={handleProofSubmit} 
            isEvaluating={isLoading} 
          />
        );
      case AppStep.FEEDBACK:
        return (
          <FeedbackDisplay 
            evaluation={evaluations[tasks[currentTaskIndex].id]} 
            onNext={handleNextTask} 
            isLastTask={currentTaskIndex === tasks.length - 1} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-doer-dark text-doer-text font-sans selection:bg-doer-accent selection:text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setStep(AppStep.DASHBOARD)}>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                <BrainCircuit size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">DOER</span>
          </div>
          
          {step !== AppStep.DASHBOARD && step !== AppStep.GOAL_INPUT && (
             <div className="text-xs font-mono text-slate-500">
                SESSION IN PROGRESS
             </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-600 text-sm">
         <p>&copy; {new Date().getFullYear()} DOER. Focus on Output.</p>
      </footer>
    </div>
  );
};

export default App;