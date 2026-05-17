import { useAppContext } from '../context/AppContext';
import { clsx } from 'clsx';
import { Target, Clock, AlertCircle, ChevronRight, CheckCircle2 } from 'lucide-react';

export const Dashboard = () => {
  const { role } = useAppContext();

  return (
    <div className="space-y-6 animate-fade-in">
      {role === 'employee' && <EmployeeDashboard />}
      {role === 'manager' && <ManagerDashboard />}
      {role === 'admin' && <AdminDashboard />}
    </div>
  );
};

const EmployeeDashboard = () => {
  return (
    <>
      <div className="glass-panel p-6 border-l-4 border-l-accent-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Target size={120} />
        </div>
        <div className="flex items-center justify-between relative z-10">
          <div>
            <h2 className="text-2xl font-display font-semibold mb-2 text-white">Your Goal Health — FY 2025–26</h2>
            <p className="text-text-muted text-sm max-w-xl">
              Track your progress and update achievements. Keep your goals aligned with the company's thrust areas to maximize impact.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-sm font-medium text-text-muted mb-1">Weightage Allocated</div>
              <div className="text-3xl font-display font-bold text-white">85<span className="text-lg text-text-muted font-medium">/100%</span></div>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-bg-base border-t-accent-primary border-r-accent-primary flex items-center justify-center transform -rotate-45">
              <div className="transform rotate-45 text-sm font-bold text-accent-primary">85%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-accent-warning/10 border border-accent-warning/20 rounded-xl p-4 flex items-start gap-4">
        <AlertCircle className="text-accent-warning shrink-0 mt-0.5" size={20} />
        <div className="flex-1">
          <h4 className="text-accent-warning font-semibold text-sm mb-1">Q1 Check-in window is open</h4>
          <p className="text-accent-warning/80 text-sm">Update your achievements by July 31st to ensure your performance is recorded for the current cycle.</p>
        </div>
        <button className="px-4 py-2 bg-accent-warning/20 hover:bg-accent-warning/30 text-accent-warning text-sm font-medium rounded-lg transition-colors">
          Update Now
        </button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-medium text-lg text-white">Current Goals</h3>
          <button className="text-sm text-accent-primary hover:text-indigo-400 font-medium flex items-center gap-1">
            View All <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Launch AtomQuest Portal V1', thrust: 'Innovation', uom: 'Milestone', progress: 75, status: 'On Track', color: 'accent-primary' },
            { title: 'Reduce Server Costs by 15%', thrust: 'Efficiency', uom: 'Percentage', progress: 40, status: 'At Risk', color: 'accent-warning' },
            { title: 'Onboard 50 New Enterprise Clients', thrust: 'Growth', uom: 'Count', progress: 100, status: 'Completed', color: 'accent-success' },
          ].map((goal, i) => (
            <div key={i} className="glass-card p-5 group hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-black/20">
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs font-medium text-text-muted">
                  {goal.thrust}
                </span>
                <span className={clsx(
                  "px-2.5 py-1 rounded-pill text-xs font-bold border",
                  goal.status === 'Completed' ? "bg-accent-success/10 text-accent-success border-accent-success/20" :
                  goal.status === 'On Track' ? "bg-accent-primary/10 text-accent-primary border-accent-primary/20" :
                  "bg-accent-warning/10 text-accent-warning border-accent-warning/20"
                )}>
                  {goal.status}
                </span>
              </div>
              <h4 className="font-medium text-white mb-4 line-clamp-2 group-hover:text-accent-primary transition-colors">{goal.title}</h4>
              
              <div className="mt-auto">
                <div className="flex justify-between text-xs text-text-muted mb-2">
                  <span>Progress ({goal.uom})</span>
                  <span className="font-medium text-white">{goal.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={clsx("h-full rounded-full progress-bar-fill", `bg-${goal.color}`)}
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const ManagerDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 border-t-2 border-accent-primary">
          <div className="text-sm font-medium text-text-muted mb-2">Team Goals Submitted</div>
          <div className="text-3xl font-display font-bold text-white mb-2">8/12</div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-accent-primary progress-bar-fill" style={{ width: '66%' }} />
          </div>
        </div>
        <div className="glass-panel p-6 border-t-2 border-accent-warning">
          <div className="text-sm font-medium text-text-muted mb-2">Pending Approvals</div>
          <div className="text-3xl font-display font-bold text-white mb-2">3</div>
          <p className="text-xs text-accent-warning">Requires action before Friday</p>
        </div>
        <div className="glass-panel p-6 border-t-2 border-accent-success">
          <div className="text-sm font-medium text-text-muted mb-2">Q1 Check-in Rate</div>
          <div className="text-3xl font-display font-bold text-white mb-2">45%</div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-accent-success progress-bar-fill" style={{ width: '45%' }} />
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <h3 className="font-display font-medium text-lg text-white">Team Overview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-xs uppercase tracking-wider text-text-muted">
                <th className="p-4 font-medium">Team Member</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Goals</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {[
                { name: 'Sarah Jenkins', role: 'Frontend Developer', goals: 4, status: 'Pending Approval', statusColor: 'warning' },
                { name: 'Michael Chen', role: 'Backend Developer', goals: 5, status: 'Approved', statusColor: 'success' },
                { name: 'Emma Wilson', role: 'UI Designer', goals: 0, status: 'Not Submitted', statusColor: 'danger' },
              ].map((member, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-medium text-white">
                        {member.name.charAt(0)}
                      </div>
                      <span className="font-medium text-white">{member.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-text-muted">{member.role}</td>
                  <td className="p-4 text-white font-medium">{member.goals}</td>
                  <td className="p-4">
                    <span className={clsx(
                      "px-2.5 py-1 rounded-pill text-xs font-medium border",
                      member.statusColor === 'warning' ? "bg-accent-warning/10 text-accent-warning border-accent-warning/20" :
                      member.statusColor === 'success' ? "bg-accent-success/10 text-accent-success border-accent-success/20" :
                      "bg-accent-danger/10 text-accent-danger border-accent-danger/20"
                    )}>
                      {member.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {member.status === 'Pending Approval' ? (
                      <button className="px-3 py-1.5 bg-accent-primary hover:bg-indigo-600 text-white text-xs font-medium rounded-lg transition-colors">
                        Review
                      </button>
                    ) : (
                      <button className="px-3 py-1.5 text-text-muted hover:text-white text-xs font-medium transition-colors">
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Employees', value: '1,248', trend: '+12' },
          { label: 'Goals Submitted', value: '84%', trend: '+5%' },
          { label: 'Approval Rate', value: '92%', trend: '+2%' },
          { label: 'Overdue Check-ins', value: '143', trend: '-24', trendColor: 'text-accent-success' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-5">
            <div className="text-sm font-medium text-text-muted mb-1">{stat.label}</div>
            <div className="flex items-end justify-between">
              <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
              <div className={clsx("text-xs font-medium", stat.trendColor || "text-accent-primary")}>
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card overflow-hidden flex flex-col">
          <div className="p-5 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-display font-medium text-white">Cycle Management</h3>
            <span className="px-2.5 py-1 bg-accent-success/10 text-accent-success border border-accent-success/20 rounded-pill text-xs font-bold">
              FY 2025-26 Active
            </span>
          </div>
          <div className="p-5 flex-1">
            <div className="space-y-4">
              {['Goal Setting', 'Q1 Check-in', 'Q2 Check-in', 'Q3 Check-in', 'Year End Review'].map((phase, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-bg-base/50">
                  <div className="flex items-center gap-4">
                    <div className={clsx(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      i === 1 ? "bg-accent-primary text-white" : i < 1 ? "bg-accent-success/20 text-accent-success" : "bg-white/5 text-text-muted"
                    )}>
                      {i < 1 ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-white">{phase}</h4>
                      <p className="text-xs text-text-muted">{i === 1 ? 'Closes Jul 31, 2025' : i < 1 ? 'Closed May 15, 2025' : 'Upcoming'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-text-muted mr-2">
                      {i === 1 ? 'Open' : 'Closed'}
                    </span>
                    <button className={clsx(
                      "relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none",
                      i === 1 ? "bg-accent-primary" : "bg-white/10"
                    )}>
                      <span className={clsx(
                        "inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform",
                        i === 1 ? "translate-x-4" : "translate-x-1"
                      )} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card overflow-hidden flex flex-col">
          <div className="p-5 border-b border-white/5">
            <h3 className="font-display font-medium text-white">Audit Log</h3>
          </div>
          <div className="p-0 flex-1 overflow-y-auto max-h-[400px]">
            <div className="divide-y divide-white/5">
              {[
                { user: 'Admin System', action: 'Opened Q1 Window', time: '10 mins ago' },
                { user: 'Sarah Jenkins', action: 'Submitted Goals', time: '1 hr ago' },
                { user: 'David Kim', action: 'Approved team goals', time: '2 hrs ago' },
                { user: 'Emma Wilson', action: 'Updated Q1 Achievement', time: '5 hrs ago' },
                { user: 'System', action: 'Daily Sync Completed', time: '1 day ago' },
              ].map((log, i) => (
                <div key={i} className="p-4 hover:bg-white/[0.02] transition-colors">
                  <p className="text-sm text-white mb-1">
                    <span className="font-medium">{log.user}</span> {log.action}
                  </p>
                  <p className="text-xs text-text-muted">{log.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
