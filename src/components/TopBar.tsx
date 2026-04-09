import { Menu, Bell, Sun, Moon, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';

const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/zones': 'Secure Zones',
  '/logs': 'Access Logs',
  '/comparison': 'VPN vs ZTNA',
  '/architecture': 'Architecture',
  '/explanation': 'Learn More',
};

export function TopBar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { state, dispatch } = useAuth();
  const location = useLocation();
  const title = routeTitles[location.pathname] || 'Dashboard';
  const { user, theme, alerts } = state;

  return (
    <div className="h-16 border-b border-zinc-200/50 dark:border-zinc-800/50 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 shrink-0 transition-colors duration-200 z-30 sticky top-0 shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 lg:hidden transition-all duration-200 active:scale-95"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-zinc-100 dark:to-zinc-400 m-0 hidden sm:block tracking-tight">{title}</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          className="p-2 rounded-full hover:bg-white dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative cursor-pointer p-2 rounded-full hover:bg-white dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95">
          <Bell size={20} />
          {alerts.length > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-[0_0_8px_rgba(244,63,94,0.5)]">
              {alerts.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-zinc-200/50 dark:border-zinc-800/50">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">{user?.name}</span>
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold tracking-wide uppercase">{user?.role}</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold border border-zinc-200 dark:border-zinc-700 shadow-sm transition-transform hover:scale-105">
            {user?.avatar || <UserIcon size={18} />}
          </div>
        </div>
      </div>
    </div>
  );
}
