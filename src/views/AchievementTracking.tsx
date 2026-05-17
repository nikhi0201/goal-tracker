import { useState } from 'react';
import { Lock, Info, Save, TrendingUp } from 'lucide-react';
import { clsx } from 'clsx';
import { useAppContext } from '../context/AppContext';

export const AchievementTracking = () => {
  const { currentQuarter } = useAppContext();
  
  // Mock data
  const [goals, setGoals] = useState([
    { id: 1, title: 'Revenue Growth', target: 500000, uom: 'Currency', q1: 120000, q2: null, q3: null, q4: null },
    { id: 2, title: 'Client Retention', target: 95, uom: 'Percentage', q1: 96, q2: null, q3: null, q4: null },
    { id: 3, title: 'Product Launch V2', target: 100, uom: 'Milestone', q1: 25, q2: null, q3: null, q4: null },
  ]);

  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'] as const;

  const handleActualChange = (id: number, quarter: string, value: string) => {
    setGoals(goals.map(g => {
      if (g.id === id) {
        return { ...g, [quarter.toLowerCase()]: value ? Number(value) : null };
      }
      return g;
    }));
  };

  const calculateScore = (actual: number | null, target: number) => {
    if (actual === null) return null;
    const score = Math.round((actual / target) * 100);
    return Math.min(score, 120); // Cap at 120%
  };

  return (
    <div className="animate-fade-in pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-display font-semibold text-white mb-2">Achievement Tracking</h2>
          <p className="text-text-muted text-sm">Update your actuals for the current active quarter.</p>
        </div>
        <div className="flex items-center gap-3 bg-accent-warning/10 border border-accent-warning/20 px-4 py-2 rounded-xl text-accent-warning text-sm">
          <TrendingUp size={18} />
          <span className="font-medium">{currentQuarter} Window Open</span>
          <span className="opacity-70">closes in 14 days</span>
        </div>
      </div>

      <div className="glass-card overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/10 text-xs uppercase tracking-wider text-text-muted">
                <th className="p-4 font-medium w-1/4">Goal Details</th>
                <th className="p-4 font-medium w-32">Target</th>
                {quarters.map(q => (
                  <th key={q} className={clsx("p-4 font-medium w-32", q === currentQuarter ? "text-accent-primary bg-accent-primary/5" : "")}>
                    {q} Actual
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {goals.map((goal) => (
                <tr key={goal.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="p-4">
                    <div className="font-medium text-white text-sm mb-1">{goal.title}</div>
                    <div className="flex items-center gap-1.5 text-xs text-text-muted">
                      {goal.uom} 
                      <div className="relative group/tooltip cursor-help">
                        <Info size={12} className="hover:text-white" />
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 p-2 bg-bg-elevated text-white text-xs rounded shadow-xl border border-white/10 opacity-0 group-hover/tooltip:opacity-100 pointer-events-none transition-opacity z-10">
                          Scoring formula: (Actual / Target) * 100. Capped at 120%.
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-display font-semibold text-white">
                      {goal.uom === 'Currency' ? '$' : ''}{goal.target.toLocaleString()}{goal.uom === 'Percentage' ? '%' : ''}
                    </div>
                  </td>
                  
                  {quarters.map((q) => {
                    const qKey = q.toLowerCase() as keyof typeof goal;
                    const val = goal[qKey] as number | null;
                    const isOpen = q === currentQuarter;
                    const isPast = quarters.indexOf(q) < quarters.indexOf(currentQuarter as any);
                    
                    const score = calculateScore(val, goal.target);
                    
                    return (
                      <td key={q} className={clsx("p-4", isOpen ? "bg-accent-primary/5" : "")}>
                        {isOpen ? (
                          <div className="relative">
                            <input
                              type="number"
                              value={val === null ? '' : val}
                              onChange={(e) => handleActualChange(goal.id, q, e.target.value)}
                              placeholder="Enter val"
                              className="w-full bg-bg-elevated border border-accent-primary/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary"
                            />
                            {score !== null && (
                              <div className="absolute -bottom-6 left-0 text-[10px] font-medium text-accent-success flex items-center gap-1">
                                Score: {score}%
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex flex-col gap-1">
                            <div className={clsx(
                              "flex items-center gap-2 text-sm px-3 py-2 rounded-lg border",
                              isPast ? "bg-white/5 border-white/5 text-white" : "bg-transparent border-transparent text-text-muted opacity-50 relative overflow-hidden"
                            )}>
                              {isPast ? val?.toLocaleString() || '-' : <><Lock size={14} className="opacity-50" /> <span className="text-xs">Locked</span></>}
                              {!isPast && (
                                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPHBhdGggZD0iTTAgOEw4IDBaTTAgMEw4IDhaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] opacity-20" />
                              )}
                            </div>
                            {isPast && score !== null && (
                              <div className="text-[10px] font-medium text-accent-success px-1">
                                {score}% achieved
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="fixed bottom-0 left-[260px] right-0 p-6 bg-bg-base/80 backdrop-blur-xl border-t border-white/5 flex justify-end z-30">
        <button className="px-6 py-2.5 rounded-xl bg-accent-primary hover:bg-indigo-600 text-white font-medium transition-colors flex items-center gap-2 shadow-lg shadow-accent-primary/20">
          <Save size={18} /> Save & Submit Updates
        </button>
      </div>
    </div>
  );
};
