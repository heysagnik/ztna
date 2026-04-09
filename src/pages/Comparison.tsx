import { Network, Shield, X, Check } from 'lucide-react';

export default function Comparison() {
  const minWidthForSvg = () => '100%';

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Architecture Comparison</h2>
        <p className="text-gray-500 dark:text-gray-400">
          Contrasting the traditional network perimeter approach with Zero Trust patterns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* VPN Card */}
        <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-rose-200/50 dark:border-rose-900/30 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg">
              <Network size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Traditional VPN</h3>
              <p className="text-orange-600 dark:text-orange-400 font-medium tracking-wide">"Castle-and-moat model"</p>
            </div>
            <div className="ml-auto">
              <span className="text-xs font-bold px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full border border-red-200 dark:border-red-800/50">
                HIGH RISK
              </span>
            </div>
          </div>
          
          <ul className="space-y-4 text-gray-600 dark:text-gray-300">
            {[
              "Full network access once inside",
              "No per-resource verification",
              "Flat network — lateral movement possible",
              "Single breach = full compromise",
              "Slow and bandwidth-limited",
              "No device trust evaluation",
              "Static, perimeter-based rules"
            ].map(item => (
              <li key={item} className="flex items-start gap-3">
                <X size={20} className="text-orange-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ZTNA Card */}
        <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-emerald-200/50 dark:border-emerald-900/30 rounded-2xl p-6 shadow-[0_8px_30px_rgba(16,185,129,0.05)] dark:shadow-[0_8px_30px_rgba(16,185,129,0.15)] hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg">
              <Shield size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Zero Trust (ZTNA)</h3>
              <p className="text-green-600 dark:text-green-400 font-medium tracking-wide">"Never trust, always verify"</p>
            </div>
            <div className="ml-auto">
              <span className="text-xs font-bold px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full border border-green-200 dark:border-green-800/50">
                LOW RISK
              </span>
            </div>
          </div>
          
          <ul className="space-y-4 text-gray-600 dark:text-gray-300">
            {[
              "Per-request access verification",
              "Identity + device + context checks",
              "Micro-segmented — no lateral movement",
              "Breach contains blast radius",
              "Cloud-native, remote-friendly",
              "Continuous trust evaluation",
              "Dynamic, risk-based policies"
            ].map(item => (
              <li key={item} className="flex items-start gap-3">
                <Check size={20} className="text-green-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-4 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.1)] w-full overflow-hidden">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 text-center">Interactive Request Flow</h3>
        <div className="w-full">
          <svg viewBox="0 0 850 350" className="w-full h-auto font-sans" style={{ minWidth: minWidthForSvg() }}>
            {/* VPN Flow (Top) */}
            <text x="20" y="40" className="fill-gray-900 dark:fill-gray-100 font-bold" fontSize="16">VPN Flow</text>
            
            <rect x="20" y="60" width="80" height="60" rx="8" className="fill-gray-100 dark:fill-gray-800 stroke-gray-300 dark:stroke-gray-700 stroke-2" />
            <text x="60" y="95" className="fill-gray-600 dark:fill-gray-300 text-sm" textAnchor="middle">User</text>
            
            <path d="M 100 90 L 250 90" className="stroke-orange-400 stroke-[4] animate-pulse" fill="none" markerEnd="url(#arrow-orange)" />
            <text x="175" y="80" className="fill-orange-600 dark:fill-orange-400 text-xs font-semibold" textAnchor="middle">VPN Tunnel</text>
            
            <rect x="250" y="60" width="100" height="60" rx="8" className="fill-orange-100 dark:fill-orange-900/30 stroke-orange-400 stroke-2" />
            <text x="300" y="95" className="fill-orange-800 dark:fill-orange-300 text-sm font-bold" textAnchor="middle">Gateway</text>
            
            <path d="M 350 90 L 500 90" className="stroke-red-400 stroke-[12] animate-pulse" fill="none" opacity="0.5" markerEnd="url(#wide-arrow-red)" />
            <text x="425" y="80" className="fill-red-600 dark:fill-red-400 text-xs font-semibold" textAnchor="middle">Full Network Access</text>

            <rect x="500" y="40" width="280" height="100" rx="12" className="fill-none stroke-red-400/50 stroke-2 stroke-dasharray-4" />
            <rect x="520" y="60" width="70" height="60" rx="4" className="fill-gray-100 dark:fill-gray-800 stroke-gray-300 dark:stroke-gray-700 stroke-1" />
            <text x="555" y="95" className="fill-gray-600 dark:fill-gray-300 text-xs" textAnchor="middle">HR DB</text>
            <rect x="605" y="60" width="70" height="60" rx="4" className="fill-gray-100 dark:fill-gray-800 stroke-gray-300 dark:stroke-gray-700 stroke-1" />
            <text x="640" y="95" className="fill-gray-600 dark:fill-gray-300 text-xs" textAnchor="middle">Finance</text>
            <rect x="690" y="60" width="70" height="60" rx="4" className="fill-gray-100 dark:fill-gray-800 stroke-gray-300 dark:stroke-gray-700 stroke-1" />
            <text x="725" y="95" className="fill-gray-600 dark:fill-gray-300 text-xs" textAnchor="middle">Eng API</text>

            {/* Diagram Separator */}
            <line x1="0" y1="170" x2="800" y2="170" className="stroke-gray-200 dark:stroke-gray-800 stroke-1" />

            {/* ZTNA Flow (Bottom) */}
            <text x="20" y="210" className="fill-gray-900 dark:fill-gray-100 font-bold" fontSize="16">ZTNA Flow</text>

            <rect x="20" y="230" width="80" height="60" rx="8" className="fill-gray-100 dark:fill-gray-800 stroke-gray-300 dark:stroke-gray-700 stroke-2" />
            <text x="60" y="265" className="fill-gray-600 dark:fill-gray-300 text-sm" textAnchor="middle">User</text>
            
            <path d="M 100 260 L 250 260" className="stroke-indigo-400 stroke-[2] animate-pulse" fill="none" markerEnd="url(#arrow-indigo)" strokeDasharray="4 4"/>
            <text x="175" y="250" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-semibold" textAnchor="middle">Identity + Device Check</text>

            <rect x="250" y="230" width="100" height="60" rx="8" className="fill-indigo-100 dark:fill-indigo-900/30 stroke-indigo-400 stroke-2" />
            <text x="300" y="265" className="fill-indigo-800 dark:fill-indigo-300 text-sm font-bold" textAnchor="middle">Policy Engine</text>

            {/* Isolated paths */}
            <path d="M 350 250 L 520 220" className="stroke-green-500 stroke-[2] animate-pulse" fill="none" markerEnd="url(#arrow-green)" />
            <path d="M 350 260 L 605 260" className="stroke-gray-300 dark:stroke-gray-700 stroke-[2]" fill="none" markerEnd="url(#arrow-gray)" />
            <path d="M 350 270 L 690 300" className="stroke-gray-300 dark:stroke-gray-700 stroke-[2]" fill="none" markerEnd="url(#arrow-gray)" />

            <text x="430" y="225" className="fill-green-600 dark:fill-green-400 text-xs font-semibold" textAnchor="middle">Authorized Only</text>

            <rect x="520" y="190" width="70" height="60" rx="4" className="fill-green-50 dark:fill-green-900/20 stroke-green-400 stroke-2" />
            <text x="555" y="225" className="fill-green-700 dark:fill-green-400 text-xs" textAnchor="middle">HR DB</text>

            <rect x="605" y="230" width="70" height="60" rx="4" className="fill-gray-50 dark:fill-gray-900/20 stroke-gray-300 dark:stroke-gray-700 stroke-2 opacity-50" />
            <text x="640" y="265" className="fill-gray-400 text-xs" textAnchor="middle">Finance</text>

            <rect x="690" y="270" width="70" height="60" rx="4" className="fill-gray-50 dark:fill-gray-900/20 stroke-gray-300 dark:stroke-gray-700 stroke-2 opacity-50" />
            <text x="725" y="305" className="fill-gray-400 text-xs" textAnchor="middle">Eng API</text>

            <defs>
              <marker id="arrow-orange" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#fb923c" />
              </marker>
              <marker id="wide-arrow-red" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,4 L3,2 z" fill="#f87171" opacity="0.5"/>
              </marker>
              <marker id="arrow-indigo" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#818cf8" />
              </marker>
              <marker id="arrow-green" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#22c55e" />
              </marker>
              <marker id="arrow-gray" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#9ca3af" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
