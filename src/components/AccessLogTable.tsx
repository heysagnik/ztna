import { useState, useMemo } from 'react';
import { Search, Download, Filter } from 'lucide-react';

interface Log {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  zone: string;
  action: string;
  result: string;
  ip: string;
  device: string;
  reason: string;
}

export function AccessLogTable({ logs }: { logs: Log[] }) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [resultFilter, setResultFilter] = useState('All');
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchSearch = log.user.toLowerCase().includes(search.toLowerCase()) || log.ip.includes(search);
      const matchRole = roleFilter === 'All' || log.role === roleFilter;
      const matchResult = resultFilter === 'All' || log.result === resultFilter.toUpperCase();
      return matchSearch && matchRole && matchResult;
    });
  }, [logs, search, roleFilter, resultFilter]);

  const totalPages = Math.ceil(filteredLogs.length / rowsPerPage);
  const paginatedLogs = filteredLogs.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const exportCSV = () => {
    // Placeholder toast logic
    alert("Exported to CSV!");
  };

  return (
    <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border-opacity-50 dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-zinc-200/50 dark:border-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 bg-zinc-50/50 dark:bg-zinc-950/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search user or IP..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 rounded-lg text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-zinc-200/50 dark:border-zinc-800/50 rounded-lg px-2 bg-white/50 dark:bg-zinc-900/50 shadow-inner">
            <Filter size={16} className="text-gray-400" />
            <select 
              value={roleFilter} 
              onChange={e => setRoleFilter(e.target.value)}
              className="bg-transparent text-sm py-2 outline-none text-gray-700 dark:text-gray-300"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Employee">Employee</option>
              <option value="Guest">Guest</option>
            </select>
          </div>
          <div className="flex items-center gap-2 border border-zinc-200/50 dark:border-zinc-800/50 rounded-lg px-2 bg-white/50 dark:bg-zinc-900/50 shadow-inner">
            <Filter size={16} className="text-gray-400" />
            <select 
              value={resultFilter} 
              onChange={e => setResultFilter(e.target.value)}
              className="bg-transparent text-sm py-2 outline-none text-gray-700 dark:text-gray-300"
            >
              <option value="All">All Results</option>
              <option value="Allowed">Allowed</option>
              <option value="Denied">Denied</option>
            </select>
          </div>
          <button 
            onClick={exportCSV}
            className="flex items-center gap-2 px-3 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-lg text-sm font-medium transition-colors"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-zinc-50/50 dark:bg-zinc-950/50 text-zinc-500 dark:text-zinc-400 border-b border-zinc-200/50 dark:border-zinc-800/50">
            <tr>
              <th className="px-4 py-3 font-medium">Timestamp</th>
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Zone</th>
              <th className="px-4 py-3 font-medium">Action</th>
              <th className="px-4 py-3 font-medium">Result</th>
              <th className="px-4 py-3 font-medium">IP Addr</th>
              <th className="px-4 py-3 font-medium">Device</th>
              <th className="px-4 py-3 font-medium">Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {paginatedLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors animate-in fade-in">
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                  {new Date(log.timestamp).toLocaleString(undefined, {
                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
                  })}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">{log.user}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{log.role}</td>
                <td className="px-4 py-3 text-gray-900 dark:text-gray-300">{log.zone}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{log.action}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    log.result === 'ALLOWED' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {log.result}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400 font-mono text-xs">{log.ip}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{log.device}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{log.reason}</td>
              </tr>
            ))}
            {paginatedLogs.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  No access logs found matching criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-zinc-200/50 dark:border-zinc-800/50 flex items-center justify-between shrink-0 bg-zinc-50/50 dark:bg-zinc-950/50">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Showing {Math.min((page - 1) * rowsPerPage + 1, filteredLogs.length)} to {Math.min(page * rowsPerPage, filteredLogs.length)} of {filteredLogs.length} entries
        </span>
        <div className="flex gap-2">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-sm disabled:opacity-50 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          >
            Previous
          </button>
          <button 
            disabled={page === totalPages || totalPages === 0}
            onClick={() => setPage(p => p + 1)}
            className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-sm disabled:opacity-50 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
