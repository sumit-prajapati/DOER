import { Session, UserStats } from "../types";

const SESSIONS_KEY = 'doer_sessions';
const STATS_KEY = 'doer_stats';

export const getHistory = (): Session[] => {
  const data = localStorage.getItem(SESSIONS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSession = (session: Session) => {
  const history = getHistory();
  const updatedHistory = [session, ...history];
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(updatedHistory));
  updateStats(session);
};

export const getStats = (): UserStats => {
  const data = localStorage.getItem(STATS_KEY);
  return data ? JSON.parse(data) : { totalSessions: 0, totalOutputStreak: 0, lastActiveDate: null };
};

const updateStats = (session: Session) => {
  const stats = getStats();
  const today = new Date().toISOString().split('T')[0];
  
  let streak = stats.totalOutputStreak;
  if (stats.lastActiveDate) {
    const lastDate = new Date(stats.lastActiveDate);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

    if (diffDays === 1) {
        streak += 1;
    } else if (diffDays > 1) {
        streak = 1; // Reset if missed a day
    }
    // If same day, keep streak as is
  } else {
    streak = 1;
  }

  const newStats: UserStats = {
    totalSessions: stats.totalSessions + 1,
    totalOutputStreak: streak,
    lastActiveDate: today,
  };

  localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
};