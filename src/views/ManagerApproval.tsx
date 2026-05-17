import { useState } from 'react';
import { Check, X, MessageSquare, AlertCircle, ArrowLeft, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ManagerApproval = () => {
  const [status, setStatus] = useState<'pending' | 'approved' | 'returned'>('pending');
  const [showReworkDrawer, setShowReworkDrawer] = useState(false);
  const [reworkReason, setReworkReason] = useState('');

  const employeeInfo = {
    name: 'Sarah Jenkins',
    role: 'Frontend Developer',
    avatar: 'S',
    submittedAt: 'Today, 09:41 AM'
  };

  const handleApprove = () => {
    setStatus('approved');
  };

  const handleReturn = () => {
    setStatus('returned');
    setShowReworkDrawer(false);
  };

  return (
    <div className="h-full flex flex-col -m-8">
      {/* Header */}
      <div className="h-20 border-b border-white/5 bg-bg-surface px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">
            {employeeInfo.avatar}
          </div>
          <div>
            <h2 className="font-display font-medium text-white text-lg leading-tight">{employeeInfo.name}</h2>
            <div className="text-xs text-text-muted">
              {employeeInfo.role} • Submitted {employeeInfo.submittedAt}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {status === 'pending' && (
            <>
              <button 
                onClick={() => setShowReworkDrawer(true)}
                className="px-4 py-2 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                <X size={18} /> Return
              </button>
              <button 
                onClick={handleApprove}
                className="px-6 py-2 rounded-xl bg-accent-primary hover:bg-indigo-600 text-white font-medium transition-all shadow-lg shadow-accent-primary/20 flex items-center gap-2 group overflow-hidden relative"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Check size={18} /> Approve Goals
                </span>
                <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </button>
            </>
          )}
          {status === 'approved' && (
            <div className="px-4 py-2 rounded-xl bg-accent-success/20 text-accent-success font-medium flex items-center gap-2 animate-fade-in">
              <Check size={18} /> Approved
            </div>
          )}
          {status === 'returned' && (
            <div className="px-4 py-2 rounded-xl bg-accent-warning/20 text-accent-warning font-medium flex items-center gap-2 animate-fade-in">
              <AlertCircle size={18} /> Returned for Rework
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex relative">
        {/* Left: Goal Sheet View */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { id: 1, title: 'Build React Component Library', weight: 40, target: '100%', thrust: 'Quality' },
              { id: 2, title: 'Improve Accessibility Score', weight: 30, target: '99', thrust: 'User Experience' },
              { id: 3, title: 'Mentor Junior Developers', weight: 30, target: '2 Devs', thrust: 'Culture' },
            ].map((goal) => (
              <div key={goal.id} className="glass-card p-6 border-l-4 border-l-white/20 hover:border-l-accent-primary transition-colors group relative">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="px-2 py-1 bg-white/5 rounded text-xs text-text-muted mb-2 inline-block">
                      {goal.thrust}
                    </span>
                    <h3 className="text-lg font-medium text-white">{goal.title}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-text-muted">Weightage</div>
                    <div className="text-xl font-display font-semibold text-accent-primary">{goal.weight}%</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6 p-4 rounded-xl bg-black/20">
                  <div>
                    <div className="text-xs text-text-muted mb-1">Target</div>
                    <div className="text-sm text-white font-medium">{goal.target}</div>
                  </div>
                  <div>
                    <div className="text-xs text-text-muted mb-1">UoM</div>
                    <div className="text-sm text-white font-medium">Percentage</div>
                  </div>
                </div>

                {/* Simulated inline comment button on hover */}
                <button className="absolute -right-3 -top-3 w-8 h-8 rounded-full bg-accent-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg scale-90 hover:scale-100">
                  <MessageSquare size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Comment & Edit Panel (Rework Drawer overlay) */}
        <AnimatePresence>
          {showReworkDrawer && (
            <motion.div 
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              className="w-80 border-l border-white/5 bg-bg-surface flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-20 absolute right-0 top-0 bottom-0"
            >
              <div className="p-5 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-medium text-white flex items-center gap-2">
                  <AlertCircle size={18} className="text-accent-warning" /> 
                  Return for Rework
                </h3>
                <button onClick={() => setShowReworkDrawer(false)} className="text-text-muted hover:text-white">
                  <X size={18} />
                </button>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-4">
                <div>
                  <label className="text-xs font-medium text-text-muted block mb-2">Select Reason</label>
                  <select className="w-full bg-bg-elevated border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-accent-primary outline-none">
                    <option>Targets are too low</option>
                    <option>Weightage distribution issue</option>
                    <option>Not aligned with Thrust Areas</option>
                    <option>Other (specify below)</option>
                  </select>
                </div>
                <div className="flex-1 flex flex-col">
                  <label className="text-xs font-medium text-text-muted block mb-2">Manager Comments</label>
                  <textarea 
                    className="w-full flex-1 bg-bg-elevated border border-white/10 rounded-lg p-3 text-sm text-white focus:border-accent-primary outline-none resize-none"
                    placeholder="Provide specific feedback to help the employee revise their goals..."
                    value={reworkReason}
                    onChange={(e) => setReworkReason(e.target.value)}
                  />
                </div>
              </div>
              <div className="p-5 border-t border-white/5">
                <button 
                  onClick={handleReturn}
                  className="w-full py-2.5 rounded-xl bg-accent-warning hover:bg-yellow-600 text-yellow-950 font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Send back to Employee
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
