export enum AppStep {
  DASHBOARD = 'DASHBOARD',
  GOAL_INPUT = 'GOAL_INPUT',
  PLANNING = 'PLANNING',
  DO_MODE = 'DO_MODE',
  PROOF_SUBMISSION = 'PROOF_SUBMISSION',
  FEEDBACK = 'FEEDBACK',
}

export interface Task {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  completed: boolean;
  outputType?: 'text' | 'image' | 'code' | 'other';
}

export interface Evaluation {
  strengths: string[];
  improvements: string[];
  nextStep: string;
  score: number; // 0-100
}

export interface Session {
  id: string;
  goal: string;
  date: string;
  tasks: Task[];
  completedTasks: number;
  durationMinutes: number;
  evaluations: Record<string, Evaluation>; // taskId -> Evaluation
}

export interface UserStats {
  totalSessions: number;
  totalOutputStreak: number;
  lastActiveDate: string | null;
}