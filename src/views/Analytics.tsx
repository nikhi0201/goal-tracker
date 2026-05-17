import { Download } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

export const Analytics = () => {
  const trendData = [
    { name: 'Q1', Engineering: 85, Design: 92, Sales: 78, OrgAvg: 82 },
    { name: 'Q2', Engineering: 88, Design: 90, Sales: 85, OrgAvg: 86 },
    { name: 'Q3', Engineering: 92, Design: 95, Sales: 90, OrgAvg: 91 },
    { name: 'Q4', Engineering: 95, Design: 96, Sales: 105, OrgAvg: 96 },
  ];

  const distributionData = [
    { name: 'Innovation', value: 35 },
    { name: 'Efficiency', value: 25 },
    { name: 'Growth', value: 30 },
    { name: 'Culture', value: 10 },
  ];
  
  const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#F43F5E'];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-semibold text-white mb-1">Performance Analytics</h2>
          <p className="text-text-muted text-sm">Org-wide insights and goal distributions.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors flex items-center gap-2">
          <Download size={18} /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <div className="glass-card p-6 flex flex-col h-[400px]">
          <h3 className="font-display font-medium text-white mb-6">Department QoQ Completion Trend</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff1a" vertical={false} />
                <XAxis dataKey="name" stroke="#64748B" tick={{fill: '#64748B', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748B" tick={{fill: '#64748B', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#22263A', borderColor: '#ffffff1a', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ fontSize: '13px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="OrgAvg" name="Org Average" stroke="#F1F5F9" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                <Line type="monotone" dataKey="Engineering" stroke="#6366F1" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Design" stroke="#10B981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Sales" stroke="#F59E0B" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="glass-card p-6 flex flex-col h-[400px]">
          <h3 className="font-display font-medium text-white mb-6">Goal Distribution by Thrust Area</h3>
          <div className="flex-1 min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {distributionData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#22263A', borderColor: '#ffffff1a', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ fontSize: '13px' }}
                  formatter={(value: any) => [`${value}%`, 'Weight']}
                />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '13px', color: '#F1F5F9' }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mr-[120px]">
              <span className="text-3xl font-display font-bold text-white">4.2k</span>
              <span className="text-xs text-text-muted">Total Goals</span>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <div className="p-5 border-b border-white/5">
            <h3 className="font-display font-medium text-white">Manager Effectiveness Leaderboard</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/5 text-xs uppercase tracking-wider text-text-muted">
                  <th className="p-4 font-medium">Rank</th>
                  <th className="p-4 font-medium">Manager</th>
                  <th className="p-4 font-medium">Department</th>
                  <th className="p-4 font-medium">Team Goal Completion</th>
                  <th className="p-4 font-medium">Check-in Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {[
                  { rank: 1, name: 'David Kim', dept: 'Engineering', completion: 98, compliance: 100 },
                  { rank: 2, name: 'Elena Rostova', dept: 'Design', completion: 94, compliance: 100 },
                  { rank: 3, name: 'Marcus Johnson', dept: 'Sales', completion: 89, compliance: 92 },
                ].map((row) => (
                  <tr key={row.rank} className="hover:bg-white/[0.01]">
                    <td className="p-4 font-display font-bold text-accent-primary">#{row.rank}</td>
                    <td className="p-4 font-medium text-white">{row.name}</td>
                    <td className="p-4 text-text-muted">{row.dept}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-accent-success" style={{ width: `${row.completion}%` }} />
                        </div>
                        <span className="text-white font-medium">{row.completion}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-white">{row.compliance}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
