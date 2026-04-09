import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import type { User } from '../data/mockData';
import { evaluateTrust } from '../utils/auth';

export function TrustPanel({ user }: { user: User }) {
  const trust = evaluateTrust(user);

  return (
    <div className="bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm rounded-2xl p-4 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col gap-3 shrink-0 mb-2 shadow-inner">
      <h3 className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Trust Evaluation</h3>
      
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-emerald-500 dark:text-green-500" />
          <span className="text-zinc-700 dark:text-zinc-300 font-medium">Identity</span>
        </div>
        <CheckCircle2 size={16} className="text-green-500" />
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          {trust.deviceTrusted ? <CheckCircle2 size={16} className="text-emerald-500 dark:text-green-500" /> : <XCircle size={16} className="text-rose-500 dark:text-red-500" />}
          <span className="text-zinc-700 dark:text-zinc-300 font-medium">Device</span>
        </div>
        {trust.deviceTrusted ? <CheckCircle2 size={16} className="text-green-500" /> : <XCircle size={16} className="text-red-500" />}
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          {trust.locationSafe ? <CheckCircle2 size={16} className="text-emerald-500 dark:text-green-500" /> : <AlertTriangle size={16} className="text-amber-500" />}
          <span className="text-zinc-700 dark:text-zinc-300 font-medium">Location</span>
        </div>
        {trust.locationSafe ? <CheckCircle2 size={16} className="text-green-500" /> : <AlertTriangle size={16} className="text-amber-500" />}
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-500 dark:text-green-500" />
          <span className="text-zinc-700 dark:text-zinc-300 font-medium">Session</span>
        </div>
        <CheckCircle2 size={16} className="text-green-500" />
      </div>

      <div className="mt-2 pt-3 border-t border-zinc-200/50 dark:border-zinc-800/50">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Trust Score</span>
          <span className={`text-xs font-bold ${trust.trustScore >= 70 ? 'text-emerald-600 dark:text-green-400' : trust.trustScore >= 40 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-red-400'}`}>
            {trust.trustScore}/100
          </span>
        </div>
        <div className="h-1.5 w-full bg-zinc-200/50 dark:bg-zinc-800/50 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${trust.trustScore >= 70 ? 'bg-green-500' : trust.trustScore >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
            style={{ width: `${trust.trustScore}%` }}
          />
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Risk Level</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
          trust.riskLevel === 'Low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20' :
          trust.riskLevel === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
          trust.riskLevel === 'High' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
          'bg-red-500/10 text-red-400 border-red-500/20'
        }`}>
          {trust.riskLevel}
        </span>
      </div>
    </div>
  );
}
