import { useState } from 'react';
import { Users, DollarSign, Code, ShieldCheck, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { checkAccess } from '../utils/auth';
import { ZONES } from '../data/mockData';

const ICONS: Record<string, any> = {
  Users,
  DollarSign,
  Code
};

export function ZoneCard({ zone }: { zone: typeof ZONES[0] }) {
  const { state, dispatch } = useAuth();
  const { user } = state;
  const Icon = ICONS[zone.icon] || ShieldCheck;

  const [evaluating, setEvaluating] = useState(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<{ granted: boolean; reason: string } | null>(null);

  const requestAccess = () => {
    if (!user) return;
    setEvaluating(true);
    setResult(null);
    setStep(0);

    // Simulate multi-step verification
    setTimeout(() => setStep(1), 500); // Verify Identity
    setTimeout(() => setStep(2), 1000); // Check Device Trust
    setTimeout(() => {
      setStep(3); // Evaluate Permissions
      const accessResult = checkAccess(user.role, zone.id, ZONES);
      setResult(accessResult);
      
      // Log it
      dispatch({
        type: 'ADD_LOG',
        payload: {
          id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          timestamp: new Date().toISOString(),
          user: user.name,
          role: user.role,
          zone: zone.name,
          action: "ACCESS",
          result: accessResult.granted ? "ALLOWED" : "DENIED",
          ip: "192.168.1.100", // simulated
          device: user.deviceName,
          reason: accessResult.reason
        }
      });
      
      setTimeout(() => setEvaluating(false), 500);
    }, 1500);
  };

  const reset = () => {
    setResult(null);
    setStep(0);
  };

  return (
    <div className={`relative bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border rounded-2xl p-5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] ${
      result?.granted ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] bg-emerald-50/30 dark:bg-emerald-900/20' : result !== null ? 'border-rose-500/50 shadow-[0_0_30px_rgba(244,63,94,0.15)] bg-rose-50/30 dark:bg-rose-900/20' : 'border-zinc-200/50 dark:border-zinc-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:border-indigo-500/30'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
            <Icon size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{zone.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{zone.description}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
          zone.sensitivity === 'Critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
          zone.sensitivity === 'High' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
          'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
        }`}>
          {zone.sensitivity} Sensitivity
        </span>
        <span className="text-xs font-semibold px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
          {zone.dataClassification}
        </span>
      </div>

      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Internal Resources</p>
        <ul className="text-sm text-gray-600 dark:text-gray-300 list-disc pl-4 space-y-1">
          {zone.resources.map(res => <li key={res}>{res}</li>)}
        </ul>
      </div>

      {!evaluating && result === null && (
        <button 
          onClick={requestAccess}
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-0.5 outline-none active:scale-[0.98]"
        >
          Request Access
        </button>
      )}

      {evaluating && (
        <div className="bg-gray-50 dark:bg-gray-950 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-2">
            {step >= 1 ? <CheckCircle2 className="text-green-500 shrink-0" size={18} /> : <Loader2 className="animate-spin text-indigo-500 shrink-0" size={18} />}
            <span className={`text-sm ${step >= 1 ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>Verifying identity...</span>
          </div>
          <div className="flex items-center gap-3 mb-2">
            {step >= 2 ? (user?.deviceTrusted ? <CheckCircle2 className="text-green-500 shrink-0" size={18} /> : <XCircle className="text-red-500 shrink-0" size={18} />) : <Loader2 className={`shrink-0 ${step === 1 ? 'animate-spin text-indigo-500' : 'text-gray-300 dark:text-gray-700'}`} size={18} />}
            <span className={`text-sm ${step >= 2 ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>Checking device trust...</span>
          </div>
          <div className="flex items-center gap-3">
            {step >= 3 ? (result?.granted ? <CheckCircle2 className="text-green-500 shrink-0" size={18} /> : <XCircle className="text-red-500 shrink-0" size={18} />) : <Loader2 className={`shrink-0 ${step === 2 ? 'animate-spin text-indigo-500' : 'text-gray-300 dark:text-gray-700'}`} size={18} />}
            <span className={`text-sm ${step >= 3 ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>Evaluating permissions...</span>
          </div>
        </div>
      )}

      {result !== null && !evaluating && (
        <div className={`p-4 rounded-lg border ${result.granted ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-900' : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-900'}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {result.granted ? <CheckCircle2 className="text-green-500" size={20} /> : <XCircle className="text-red-500" size={20} />}
              <h4 className={`font-bold ${result.granted ? 'text-green-800 dark:text-green-400' : 'text-red-800 dark:text-red-400'}`}>
                {result.granted ? 'Access Granted' : 'Access Denied'}
              </h4>
            </div>
            {result.granted && <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded animate-pulse">LIVE</span>}
          </div>
          <p className={`text-sm mb-3 ${result.granted ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
            {result.reason}
          </p>
          <button 
            onClick={reset}
            className={`w-full py-2 text-sm font-medium rounded-xl transition-all hover:-translate-y-0.5 active:scale-95 ${
              result.granted ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 dark:bg-emerald-900/50 dark:hover:bg-emerald-800 dark:text-emerald-200 shadow-[0_4px_14px_0_rgba(16,185,129,0.2)]' : 'bg-rose-100 hover:bg-rose-200 text-rose-800 dark:bg-rose-900/50 dark:hover:bg-rose-800 dark:text-rose-200 shadow-[0_4px_14px_0_rgba(244,63,94,0.2)]'
            }`}
          >
            Close Connection
          </button>
        </div>
      )}
    </div>
  );
}
