import { useAuth } from '../context/AuthContext';
import { ACCESS_LOGS } from '../data/mockData';
import { AccessLogTable } from '../components/AccessLogTable';

export default function AccessLogs() {
  const { state } = useAuth();
  const allLogs = [...state.accessLogs, ...ACCESS_LOGS];

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="mb-6 shrink-0">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Logs & Auditing</h2>
        <p className="text-gray-500 dark:text-gray-400">
          Comprehensive log of all access requests evaluated by the policy engine.
        </p>
      </div>
      <div className="flex-1 min-h-[500px]">
        <AccessLogTable logs={allLogs} />
      </div>
    </div>
  );
}
