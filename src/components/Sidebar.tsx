import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Lock, ScrollText, GitCompare, Network, BookOpen, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { TrustPanel } from './TrustPanel';

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const [collapsed, setCollapsed] = useState(false);
  const { state, dispatch } = useAuth();
  const { user } = state;

  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/zones', icon: Lock, label: 'Secure Zones' },
    { to: '/logs', icon: ScrollText, label: 'Access Logs' },
    { to: '/comparison', icon: GitCompare, label: 'VPN vs ZTNA' },
    { to: '/architecture', icon: Network, label: 'Architecture' },
    { to: '/explanation', icon: BookOpen, label: 'Learn More' },
  ];

  return (
    <div className={`flex flex-col bg-white/60 dark:bg-zinc-950/60 backdrop-blur-xl border-r border-zinc-200/50 dark:border-zinc-800/50 text-zinc-500 dark:text-zinc-400 transition-all duration-300 h-full relative z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.2)] ${collapsed ? 'lg:w-16 w-64' : 'w-64'}`}>
      <div className="flex items-center justify-between p-5 border-b border-zinc-200/50 dark:border-zinc-800/50 cursor-pointer hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-colors" onClick={() => { if(window.innerWidth >= 1024) setCollapsed(!collapsed); }}>
        <div className="flex items-center gap-3">
          <Shield className="text-indigo-600 dark:text-indigo-500 shrink-0 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" size={26} />
          <span className={`text-zinc-900 dark:text-zinc-100 font-bold text-lg tracking-wide shrink-0 ${collapsed ? 'lg:hidden' : 'block'}`}>ZTNA Pro</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1 px-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            title={collapsed ? link.label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 overflow-hidden group ${
                isActive 
                  ? 'bg-gradient-to-r from-indigo-500/10 to-transparent text-indigo-700 dark:text-indigo-400 shadow-[inset_2px_0_0_#6366f1]' 
                  : 'hover:bg-zinc-100 dark:hover:bg-zinc-900/50 hover:text-zinc-900 dark:hover:text-zinc-200 hover:-translate-y-0.5'
              }`
            }
          >
            <link.icon size={20} className={`shrink-0 transition-colors ${collapsed ? 'mx-auto' : ''}`} />
            <span className={`font-medium whitespace-nowrap ${collapsed ? 'lg:hidden' : 'block'}`}>{link.label}</span>
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-zinc-200/50 dark:border-zinc-800/50 flex flex-col gap-4">
        <div className={`${collapsed ? 'lg:hidden' : 'block'}`}>
          {user && <TrustPanel user={user} />}
        </div>
        
        <button
          onClick={() => { dispatch({ type: 'LOGOUT' }); onClose?.(); }}
          title={collapsed ? "Logout" : undefined}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 transition-all duration-200 hover:-translate-y-0.5 ${collapsed ? 'lg:justify-center w-full lg:!px-0' : 'w-full'}`}
        >
          <LogOut size={20} className={`shrink-0 ${collapsed ? 'mx-auto' : ''}`} />
          <span className={`font-medium ${collapsed ? 'lg:hidden' : 'block'}`}>Logout</span>
        </button>
      </div>
    </div>
  );
}
