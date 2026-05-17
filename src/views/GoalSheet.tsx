import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Lock, Save, Send } from 'lucide-react';
import { clsx } from 'clsx';
import { PieChart, Pie, Cell } from 'recharts';

type Goal = {
  id: string;
  title: string;
  description: string;
  uom: string;
  target: number;
  weightage: number;
  isShared?: boolean;
};

export const GoalSheet = () => {
  const [step] = useState(2); // Start at Step 2 for demo purposes
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Complete Cloud Migration Phase 1',
      description: 'Migrate core legacy databases to AWS Aurora with minimal downtime.',
      uom: 'Milestone',
      target: 100,
      weightage: 40,
      isShared: true,
    },
    {
      id: '2',
      title: 'Reduce API Latency',
      description: 'Optimize high-traffic endpoints to respond under 200ms.',
      uom: 'Percentage',
      target: 25,
      weightage: 30,
    }
  ]);
  const [expandedGoalId, setExpandedGoalId] = useState<string | null>('2');

  const totalWeightage = goals.reduce((sum, g) => sum + g.weightage, 0);
  const isOverWeight = totalWeightage > 100;

  const handleWeightageChange = (id: string, newWeight: number) => {
    setGoals(goals.map(g => g.id === id ? { ...g, weightage: newWeight } : g));
  };

  const addGoal = () => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      title: 'New Goal',
      description: '',
      uom: 'Count',
      target: 0,
      weightage: 0,
    };
    setGoals([...goals, newGoal]);
    setExpandedGoalId(newGoal.id);
  };

  // Chart data for weightage meter (Arc)
  const meterData = [
    { name: 'Used', value: totalWeightage },
    { name: 'Remaining', value: Math.max(100 - totalWeightage, 0) }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-24 animate-fade-in">
      {/* Header & Steps */}
      <div className="mb-8">
        <h2 className="text-2xl font-display font-semibold text-white mb-6">Goal Setting: FY 2025-26</h2>
        <div className="flex items-center gap-2">
          {['Thrust Areas', 'Define Goals', 'Review & Submit'].map((s, i) => (
            <div key={i} className="flex items-center">
              <div className={clsx(
                "flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold border-2 transition-colors",
                step > i + 1 ? "bg-accent-success border-accent-success text-white" :
                step === i + 1 ? "bg-accent-primary border-accent-primary text-white" :
                "bg-transparent border-white/20 text-text-muted"
              )}>
                {i + 1}
              </div>
              <span className={clsx(
                "ml-3 text-sm font-medium",
                step === i + 1 ? "text-white" : "text-text-muted"
              )}>
                {s}
              </span>
              {i < 2 && <div className="w-12 h-[2px] mx-4 bg-white/10 rounded" />}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-4">
        {goals.map((goal, index) => {
          const isExpanded = expandedGoalId === goal.id;
          return (
            <div key={goal.id} className={clsx(
              "glass-card overflow-hidden transition-all duration-300",
              isExpanded ? "border-accent-primary shadow-lg shadow-accent-primary/10" : ""
            )}>
              {/* Accordion Header */}
              <div 
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02]"
                onClick={() => setExpandedGoalId(isExpanded ? null : goal.id)}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sm font-bold text-text-muted">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-medium text-white text-base">{goal.title || 'Untitled Goal'}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
                      {goal.isShared && (
                        <span className="flex items-center gap-1 text-accent-warning bg-accent-warning/10 px-2 py-0.5 rounded">
                          <Lock size={12} /> Cascaded by Manager
                        </span>
                      )}
                      <span>{goal.uom}</span>
                      <span>Target: {goal.target}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="text-2xl font-display font-semibold text-white">{goal.weightage}%</span>
                  </div>
                  <div className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted transition-colors">
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
              </div>

              {/* Accordion Body */}
              {isExpanded && (
                <div className="p-6 border-t border-white/5 bg-black/20 space-y-6 animate-fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-text-muted mb-1.5">Goal Title</label>
                        <input 
                          type="text" 
                          value={goal.title}
                          disabled={goal.isShared}
                          onChange={(e) => setGoals(goals.map(g => g.id === goal.id ? { ...g, title: e.target.value } : g))}
                          className={clsx(
                            "w-full bg-bg-surface border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-primary transition-colors",
                            goal.isShared ? "border-white/5 opacity-70 cursor-not-allowed bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPHBhdGggZD0iTTAgOEw4IDBaTTAgMEw4IDhaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] " : "border-white/10"
                          )}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-muted mb-1.5">Description / Action Plan</label>
                        <textarea 
                          value={goal.description}
                          disabled={goal.isShared}
                          onChange={(e) => setGoals(goals.map(g => g.id === goal.id ? { ...g, description: e.target.value } : g))}
                          className={clsx(
                            "w-full bg-bg-surface border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-primary transition-colors h-24 resize-none",
                            goal.isShared ? "border-white/5 opacity-70 cursor-not-allowed" : "border-white/10"
                          )}
                        />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-text-muted mb-2">Unit of Measurement (UoM)</label>
                        <div className="flex flex-wrap gap-2">
                          {['Percentage', 'Count', 'Milestone', 'Currency', 'Date'].map(uom => (
                            <button
                              key={uom}
                              disabled={goal.isShared}
                              onClick={() => setGoals(goals.map(g => g.id === goal.id ? { ...g, uom } : g))}
                              className={clsx(
                                "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                                goal.uom === uom 
                                  ? "bg-accent-primary/20 border-accent-primary text-white" 
                                  : "bg-white/5 border-white/10 text-text-muted hover:text-white"
                              )}
                            >
                              {uom}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-text-muted mb-1.5">Target Value</label>
                          <input 
                            type="number" 
                            value={goal.target}
                            onChange={(e) => setGoals(goals.map(g => g.id === goal.id ? { ...g, target: Number(e.target.value) } : g))}
                            className="w-full bg-bg-surface border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-accent-primary"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <label className="block text-sm font-medium text-text-muted">Weightage</label>
                          <span className="text-lg font-display font-medium text-accent-primary">{goal.weightage}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          step="5"
                          value={goal.weightage}
                          onChange={(e) => handleWeightageChange(goal.id, Number(e.target.value))}
                          className="w-full accent-accent-primary h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <button 
          onClick={addGoal}
          className="w-full py-4 border-2 border-dashed border-white/10 rounded-card text-text-muted hover:text-white hover:border-white/30 hover:bg-white/[0.02] flex items-center justify-center gap-2 transition-all"
        >
          <Plus size={20} />
          <span className="font-medium">Add Another Goal</span>
        </button>
      </div>

      {/* Floating Sticky Footer */}
      <div className="fixed bottom-0 left-[260px] right-0 p-6 bg-bg-base/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-between z-30">
        <div className="flex items-center gap-6">
          <div className="relative w-24 h-12 overflow-hidden flex items-end justify-center">
            {/* Half donut chart for meter */}
            <div className="absolute top-0 w-24 h-24">
              <PieChart width={96} height={96}>
                <Pie
                  data={meterData}
                  cx={48}
                  cy={48}
                  startAngle={180}
                  endAngle={0}
                  innerRadius={36}
                  outerRadius={48}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  isAnimationActive={false}
                >
                  <Cell fill={isOverWeight ? '#F43F5E' : '#6366F1'} />
                  <Cell fill="#ffffff1a" />
                </Pie>
              </PieChart>
            </div>
            <div className="text-sm font-display font-bold text-white relative z-10 mb-1">
              {totalWeightage}%
            </div>
          </div>
          <div>
            <div className="text-sm font-medium text-white">Total Weightage</div>
            <div className={clsx("text-xs font-medium", isOverWeight ? "text-accent-danger animate-shake" : "text-text-muted")}>
              {isOverWeight ? 'Exceeds 100% maximum limit' : 'Must equal exactly 100%'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-5 py-2.5 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-2">
            <Save size={18} /> Save Draft
          </button>
          <button 
            disabled={totalWeightage !== 100}
            className="px-6 py-2.5 rounded-xl bg-accent-primary hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium transition-colors flex items-center gap-2 shadow-lg shadow-accent-primary/20"
          >
            <Send size={18} /> Submit for Approval
          </button>
        </div>
      </div>
    </div>
  );
};
