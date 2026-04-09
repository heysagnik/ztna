import { X, AlertTriangle, ShieldAlert, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Alert {
  id: string;
  type: string;
  severity: string;
  message: string;
  timestamp: string;
  user: string;
}

export function AlertBanner({ alert }: { alert: Alert }) {
  const { dispatch } = useAuth();

  let Icon = Info;
  let bgClass = "bg-blue-50 dark:bg-blue-900/20";
  let borderClass = "border-blue-200 dark:border-blue-800";
  let textClass = "text-blue-800 dark:text-blue-200";

  if (alert.severity === 'critical') {
    Icon = ShieldAlert;
    bgClass = "bg-red-50 dark:bg-red-900/20";
    borderClass = "border-red-200 dark:border-red-800";
    textClass = "text-red-800 dark:text-red-200";
  } else if (alert.severity === 'high') {
    Icon = AlertTriangle;
    bgClass = "bg-orange-50 dark:bg-orange-900/20";
    borderClass = "border-orange-200 dark:border-orange-800";
    textClass = "text-orange-800 dark:text-orange-200";
  } else if (alert.severity === 'medium') {
    Icon = AlertCircle;
    bgClass = "bg-amber-50 dark:bg-amber-900/20";
    borderClass = "border-amber-200 dark:border-amber-800";
    textClass = "text-amber-800 dark:text-amber-200";
  }

  return (
    <div className={`flex items-start md:items-center justify-between p-4 mb-3 border rounded-lg ${bgClass} ${borderClass} animate-in slide-in-from-top-2`}>
      <div className="flex items-start md:items-center gap-3">
        <Icon className={`shrink-0 mt-0.5 md:mt-0 ${textClass}`} size={20} />
        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
          <span className={`font-semibold ${textClass}`}>[{alert.type}]</span>
          <span className={`text-sm ${textClass}`}>{alert.message}</span>
          <span className="text-xs opacity-70">({alert.user})</span>
        </div>
      </div>
      <button 
        onClick={() => dispatch({ type: 'DISMISS_ALERT', payload: alert.id })}
        className={`p-1 rounded opacity-70 hover:opacity-100 transition-opacity ${textClass}`}
      >
        <X size={18} />
      </button>
    </div>
  );
}
