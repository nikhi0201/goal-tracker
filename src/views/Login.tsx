import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Shield, Users, UserCircle } from 'lucide-react';
import { useAppContext, Role } from '../context/AppContext';
import { clsx } from 'clsx';

export const Login = () => {
  const [selectedRole, setSelectedRole] = useState<Role>('employee');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      login(selectedRole);
      navigate('/');
    }, 800);
  };

  const roles = [
    { id: 'employee', label: 'Employee', icon: UserCircle, description: 'Set goals & track progress' },
    { id: 'manager', label: 'Manager', icon: Users, description: 'Review & approve team goals' },
    { id: 'admin', label: 'HR Admin', icon: Shield, description: 'Manage cycles & view analytics' },
  ] as const;

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center relative overflow-hidden bg-gradient-mesh">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/20 rounded-full blur-[120px] mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" />

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="glass-card p-10 flex flex-col items-center text-center border-t border-white/10 shadow-2xl shadow-accent-primary/10">
          
          {/* Logo with animated ring */}
          <div className="relative mb-8 group">
            <div className="absolute inset-[-4px] rounded-2xl bg-gradient-to-r from-accent-primary via-purple-500 to-accent-primary animate-[spin_4s_linear_infinite] opacity-70 group-hover:opacity-100 transition-opacity" style={{ maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude', padding: '2px', WebkitMaskComposite: 'xor' }} />
            <div className="w-16 h-16 bg-bg-surface rounded-2xl flex items-center justify-center relative z-10 border border-white/5 shadow-inner">
              <Target size={32} className="text-accent-primary" />
            </div>
          </div>

          <h1 className="text-3xl font-display font-semibold mb-2 tracking-tight text-white">AtomQuest</h1>
          <p className="text-text-muted mb-8 text-sm max-w-[260px]">Enterprise Goal Setting & Performance Tracking Portal</p>

          <div className="w-full space-y-3 mb-8 text-left">
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider pl-1">Select Demo Role</label>
            <div className="grid gap-2">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRole(r.id)}
                  className={clsx(
                    "flex items-center gap-4 p-3 rounded-xl border transition-all text-left",
                    selectedRole === r.id
                      ? "bg-accent-primary/10 border-accent-primary text-accent-primary shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                      : "bg-bg-elevated/50 border-white/5 text-text-muted hover:bg-white/5 hover:text-text-primary"
                  )}
                >
                  <r.icon size={20} className={selectedRole === r.id ? "text-accent-primary" : ""} />
                  <div>
                    <div className={clsx("font-medium text-sm", selectedRole === r.id ? "text-white" : "text-text-primary")}>{r.label}</div>
                    <div className="text-xs opacity-70">{r.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full relative group overflow-hidden bg-white text-bg-base hover:bg-gray-100 font-semibold h-12 rounded-xl flex items-center justify-center gap-3 transition-all"
          >
            {isLoggingIn ? (
              <div className="w-5 h-5 border-2 border-bg-base/30 border-t-bg-base rounded-full animate-spin" />
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#F25022" d="M1 1H10V10H1V1Z"/>
                  <path fill="#00A4EF" d="M1 11H10V20H1V11Z"/>
                  <path fill="#7FBA00" d="M11 1H20V10H11V1Z"/>
                  <path fill="#FFB900" d="M11 11H20V20H11V11Z"/>
                </svg>
                Sign in with Microsoft
              </>
            )}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
          </button>
        </div>
        
        <p className="text-center text-text-muted text-xs mt-6">
          Authorized personnel only. Intranet SSO required.
        </p>
      </div>
    </div>
  );
};
