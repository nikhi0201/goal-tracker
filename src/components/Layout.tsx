import { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Target, 
  CheckSquare, 
  TrendingUp, 
  PieChart, 
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { clsx } from 'clsx';

export const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { role, currentQuarter, logout } = useAppContext();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['employee', 'manager', 'admin'] },
    { name: 'Goal Sheet', path: '/goals', icon: Target, roles: ['employee'] },
    { name: 'Approvals', path: '/approvals', icon: CheckSquare, roles: ['manager'], badge: 3 },
    { name: 'Achievements', path: '/achievements', icon: TrendingUp, roles: ['employee', 'manager'] },
    { name: 'Analytics', path: '/analytics', icon: PieChart, roles: ['manager', 'admin'] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(role));

  return (
    <div className="flex h-screen bg-bg-base bg-noise overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={clsx(
          "flex flex-col bg-bg-surface border-r border-white/5 transition-all duration-300 relative",
          collapsed ? "w-[80px]" : "w-[260px]"
        )}
      >
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-8 bg-bg-elevated border border-white/10 rounded-full p-1 z-10 hover:bg-white/10"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-purple-600 flex items-center justify-center font-display font-bold text-lg shadow-lg shadow-accent-primary/20 shrink-0">
            A
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <h1 className="font-display font-semibold text-xl tracking-wide">AtomQuest</h1>
              <span className="text-xs text-accent-primary uppercase font-bold tracking-wider">{role}</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {filteredNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-accent-primary/10 text-accent-primary" 
                  : "text-text-muted hover:bg-white/5 hover:text-text-primary"
              )}
            >
              <item.icon size={20} className={clsx("shrink-0", location.pathname === item.path ? "text-accent-primary" : "group-hover:text-text-primary")} />
              {!collapsed && (
                <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>
              )}
              {!collapsed && item.badge && (
                <span className="ml-auto bg-accent-warning text-yellow-950 text-xs font-bold px-2 py-0.5 rounded-pill">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 mt-auto">
          <div className={clsx("flex items-center gap-3", collapsed ? "justify-center" : "")}>
            <img 
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=b6e3f4" 
              alt="User" 
              className="w-9 h-9 rounded-full border border-white/10"
            />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">Alex Carter</p>
                <p className="text-xs text-text-muted truncate">Product Design</p>
              </div>
            )}
          </div>
          <button 
            onClick={logout}
            className={clsx(
              "mt-4 flex items-center gap-3 text-text-muted hover:text-accent-danger transition-colors w-full",
              collapsed ? "justify-center" : "px-3 py-2"
            )}
          >
            <LogOut size={18} />
            {!collapsed && <span className="text-sm font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-[72px] px-8 flex items-center justify-between border-b border-white/5 bg-bg-base/50 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-4 text-sm font-medium text-text-muted">
            <span>AtomQuest</span>
            <span className="text-white/20">/</span>
            <span className="text-text-primary capitalize">{location.pathname === '/' ? 'Dashboard' : location.pathname.slice(1)}</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-bg-surface px-3 py-1.5 rounded-full border border-white/5">
              <span className="text-xs text-text-muted">Active Window:</span>
              <span className="text-sm font-bold text-accent-success flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent-success animate-pulse"></span>
                {currentQuarter} Update
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-text-muted hover:text-text-primary relative transition-colors">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-primary rounded-full border-2 border-bg-base"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
