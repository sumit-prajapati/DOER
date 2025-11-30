import React from 'react';
import { UserStats, Session, Evaluation } from '../types';
import { Button } from './Button';
import { Calendar, CheckCircle, Flame, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  stats: UserStats;
  history: Session[];
  onNewSession: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, history, onNewSession }) => {
  // Process history for chart (Sessions per day)
  const chartData = history.slice(0, 7).reverse().map((session, idx) => {
    const evals = Object.values(session.evaluations) as Evaluation[];
    const totalScore = evals.reduce((acc, curr) => acc + curr.score, 0);
    const avgScore = evals.length ? totalScore / evals.length : 0;

    return {
      name: `Session ${history.length - idx}`,
      score: avgScore,
      date: new Date(session.date).toLocaleDateString(undefined, { weekday: 'short' })
    };
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-doer-muted">Your execution history</p>
        </div>
        <Button onClick={onNewSession}>
          <Plus size={18} /> New Session
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-doer-card p-6 rounded-xl border border-slate-700 shadow-lg flex items-center gap-4">
          <div className="p-3 bg-blue-900/30 text-blue-400 rounded-lg">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">Total Sessions</p>
            <p className="text-2xl font-bold text-white">{stats.totalSessions}</p>
          </div>
        </div>

        <div className="bg-doer-card p-6 rounded-xl border border-slate-700 shadow-lg flex items-center gap-4">
          <div className="p-3 bg-orange-900/30 text-orange-400 rounded-lg">
            <Flame size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">Day Streak</p>
            <p className="text-2xl font-bold text-white">{stats.totalOutputStreak}</p>
          </div>
        </div>

        <div className="bg-doer-card p-6 rounded-xl border border-slate-700 shadow-lg flex items-center gap-4">
          <div className="p-3 bg-emerald-900/30 text-emerald-400 rounded-lg">
             <Calendar size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">Last Active</p>
            <p className="text-lg font-bold text-white">
                {stats.lastActiveDate ? new Date(stats.lastActiveDate).toLocaleDateString() : 'Never'}
            </p>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      {history.length > 0 && (
          <div className="bg-doer-card p-6 rounded-xl border border-slate-700 shadow-lg h-64">
             <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Recent Performance (Avg Score)</h3>
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData}>
                 <XAxis dataKey="name" hide />
                 <YAxis hide domain={[0, 100]} />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                    cursor={{fill: 'transparent'}}
                 />
                 <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#10b981' : '#3b82f6'} />
                    ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
          </div>
      )}

      {/* History List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Recent Sessions</h2>
        {history.length === 0 ? (
          <div className="text-center py-10 bg-slate-800/30 rounded-xl border border-slate-800 border-dashed">
            <p className="text-slate-500">No sessions yet. Start creating!</p>
          </div>
        ) : (
          history.map((session) => (
            <div key={session.id} className="bg-doer-card p-4 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-white text-lg">{session.goal}</h3>
                  <p className="text-sm text-slate-500">
                    {new Date(session.date).toLocaleString()} • {session.completedTasks} tasks
                  </p>
                </div>
                <div className="text-right">
                   {/* Simple badges for tasks */}
                   <div className="flex gap-1">
                     {session.tasks.map((t) => (
                       <div 
                         key={t.id} 
                         title={t.title}
                         className={`w-2 h-2 rounded-full ${session.evaluations[t.id] ? 'bg-doer-success' : 'bg-slate-600'}`} 
                       />
                     ))}
                   </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};