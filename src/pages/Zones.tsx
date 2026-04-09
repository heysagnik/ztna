import { ZONES } from '../data/mockData';
import { ZoneCard } from '../components/ZoneCard';

export default function Zones() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Micro-Segmented Security Zones</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl">
          Each zone requires separate authorization based on continuous trust evaluation.
          Users do not have implicit network access or lateral movement capabilities between zones. 
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ZONES.map(zone => (
          <ZoneCard key={zone.id} zone={zone} />
        ))}
      </div>

      <div className="mt-8 p-6 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-xl">
        <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-300 mb-4">Why no lateral movement?</h3>
        <p className="text-sm text-indigo-800 dark:text-indigo-400 mb-6">
          In a Zero Trust Architecture, compromising one workload or zone does not grant access to the entire network. Access is brokered per-resource.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mx-auto py-4">
          <div className="w-32 h-24 bg-white dark:bg-gray-900 border-2 border-indigo-200 dark:border-indigo-700 rounded-lg flex items-center justify-center font-bold text-gray-700 dark:text-gray-300 shadow-sm relative">
            HR System
            <div className="absolute top-1/2 -right-8 w-8 h-0.5 bg-red-400 hidden sm:block"></div>
            <div className="absolute top-1/2 -right-4 w-4 h-4 text-red-500 hidden sm:flex items-center justify-center transform -translate-y-1/2"><span className="text-2xl rotate-45">+</span></div>
          </div>
          
          <div className="w-32 h-24 bg-white dark:bg-gray-900 border-2 border-indigo-200 dark:border-indigo-700 rounded-lg flex items-center justify-center font-bold text-gray-700 dark:text-gray-300 shadow-sm relative">
            Finance DB
            <div className="absolute top-1/2 -right-8 w-8 h-0.5 bg-red-400 hidden sm:block"></div>
            <div className="absolute top-1/2 -right-4 w-4 h-4 text-red-500 hidden sm:flex items-center justify-center transform -translate-y-1/2"><span className="text-2xl rotate-45">+</span></div>
          </div>
          
          <div className="w-32 h-24 bg-white dark:bg-gray-900 border-2 border-indigo-200 dark:border-indigo-700 rounded-lg flex items-center justify-center font-bold text-gray-700 dark:text-gray-300 shadow-sm">
            Engineering
          </div>
        </div>
      </div>
    </div>
  );
}
