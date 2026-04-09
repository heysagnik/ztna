import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
}

export function StatCard({ title, value, icon, trend, trendUp, colorClass = "text-indigo-500" }: StatCardProps) {
  return (
    <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:border-indigo-500/30 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
          <h3 className={`text-3xl font-bold ${colorClass.includes('text-') ? colorClass : 'text-gray-900 dark:text-gray-100'}`}>
            {value}
          </h3>
        </div>
        <div className={`p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 shadow-inner group-hover:scale-110 transition-transform duration-300 ${colorClass}`}>
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          <span className={`font-semibold ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
            {trend}
          </span>
          <span className="ml-2 text-gray-500 dark:text-gray-400">vs last period</span>
        </div>
      )}
    </div>
  );
}
