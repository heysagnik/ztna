import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/StatCard';
import { AlertBanner } from '../components/AlertBanner';
import { CHART_DATA } from '../data/mockData';
import { Activity, ShieldCheck, ShieldAlert, Users, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Link } from 'react-router-dom';

const ROLE_DATA = [
  { name: 'Admin', value: 40, color: '#818cf8' },
  { name: 'Employee', value: 45, color: '#34d399' },
  { name: 'Guest', value: 15, color: '#f87171' }
];

export default function Dashboard() {
  const { state } = useAuth();
  const { user, accessLogs, alerts } = state;

  if (!user) return null;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:border-indigo-500/30 transition-all">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Welcome back, {user.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Last authenticated: {new Date(user.lastLogin).toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Trust Target</span>
            <span className="text-lg font-bold text-gray-900 dark:text-white">{user.trustScore}/100</span>
          </div>
          <div className="relative w-14 h-14 shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-200 dark:text-gray-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`${user.trustScore >= 70 ? 'text-green-500' : user.trustScore >= 40 ? 'text-amber-500' : 'text-red-500'}`}
                strokeDasharray={`${user.trustScore}, 100`}
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${user.trustScore >= 70 ? 'text-green-500' : user.trustScore >= 40 ? 'text-amber-500' : 'text-red-500'}`}>
              {user.trustScore}%
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Access Requests"
          value="284"
          icon={<Activity size={24} />}
          trend="+12%" trendUp={true}
          colorClass="text-gray-900 dark:text-gray-100"
        />
        <StatCard
          title="Requests Allowed"
          value="241"
          icon={<ShieldCheck size={24} />}
          trend="+15%" trendUp={true}
          colorClass="text-green-500"
        />
        <StatCard
          title="Requests Denied"
          value="43"
          icon={<ShieldAlert size={24} />}
          trend="-3%" trendUp={true} // Denials dropping is arguably good
          colorClass="text-red-500"
        />
        <StatCard
          title="Active Sessions"
          value="7"
          icon={<Users size={24} />}
          colorClass="text-blue-500"
        />
      </div>

      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map(alert => (
            <AlertBanner key={alert.id} alert={alert} />
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] h-80 flex flex-col hover:border-indigo-500/30 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Access Attempts (7 Days)</h3>
          <div className="flex-1 min-h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" className="opacity-30" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <RechartsTooltip 
                  cursor={{ fill: 'rgba(107, 114, 128, 0.1)' }}
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6', borderRadius: '0.5rem', fontSize: '14px' }}
                />
                <Bar dataKey="allowed" name="Allowed" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="denied" name="Denied" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] h-80 flex flex-col hover:border-indigo-500/30 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Access by Role</h3>
          <div className="flex-1 min-h-[240px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ROLE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {ROLE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value: any) => [`${value}%`, 'Volume']}
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6', borderRadius: '0.5rem' }} 
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] overflow-hidden">
        <div className="p-5 border-b border-zinc-200/50 dark:border-zinc-800/50 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-950/50">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Recent Access Logs</h3>
          <Link to="/logs" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-zinc-500 uppercase bg-zinc-50/50 dark:bg-zinc-950/50 border-b border-zinc-200/50 dark:border-zinc-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Target Zone</th>
                <th className="px-4 py-3 font-semibold">Result</th>
                <th className="px-4 py-3 font-semibold text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-800/50">
              {accessLogs.slice(0, 5).map(log => (
                <tr key={log.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-200 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                      {log.user.substring(0, 2).toUpperCase()}
                    </div>
                    {log.user}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{log.zone}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.result === 'ALLOWED' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {log.result}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-500 dark:text-gray-400 text-xs text-nowrap">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
