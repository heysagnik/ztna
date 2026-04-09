import { useState } from 'react';

export default function Architecture() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const TOOLTIPS: Record<string, string> = {
    'remote': 'End users connecting from outside the corporate perimeter. In ZTNA, location does not grant trust.',
    'internet': 'The open internet. ZTNA proxies requests through secure tunnels avoiding exposed inbound ports.',
    'idp': 'Identity Provider (e.g. Okta, Entra ID). Verifies user credentials and enforces Multi-Factor Authentication (MFA).',
    'policy': 'The core ZTNA brain. Continuously evaluates identity, device posture, and context before brokering connection to a specific app.',
    'hr': 'Micro-segmented internal resource. Invisible to the open internet. Accessible only by authorized personnel.',
    'finance': 'High collateral resource. Requires strict device posture checks and Step-Up authentication.',
    'eng': 'Engineering dashboards and code repositories. Access regulated per group.',
    'denied': 'Unauthorized or risky requests are dropped at the Policy Engine edge before reaching the target network.'
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto flex flex-col h-full">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Zero Trust Architecture Flow</h2>
        <p className="text-gray-500 dark:text-gray-400">
          Click on any node in the diagram below to understand its role in the security lifecycle.
        </p>
      </div>

      <div className="flex-1 min-h-[500px] bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-4 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.1)] flex flex-col relative overflow-hidden">
        <svg viewBox="-20 -20 940 560" className="w-full h-auto font-sans cursor-pointer max-h-[70vh]">
          <defs>
            <marker id="arr-req" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#94a3b8" />
            </marker>
            <marker id="arr-auth" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#a78bfa" />
            </marker>
            <marker id="arr-allow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#22c55e" />
            </marker>
            <marker id="arr-deny" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#f87171" />
            </marker>
          </defs>

          {/* Paths / Arrows */}
          <path d="M 120 260 L 250 260" stroke="#94a3b8" strokeWidth="2" fill="none" markerEnd="url(#arr-req)" strokeDasharray="4 4"/>
          <text x="185" y="250" fill="#94a3b8" fontSize="12" textAnchor="middle">HTTPS Request</text>

          <path d="M 330 230 L 450 140" stroke="#94a3b8" strokeWidth="2" fill="none" markerEnd="url(#arr-req)" />
          <text x="350" y="180" fill="#94a3b8" fontSize="12">Auth Check</text>

          <path d="M 530 140 L 485 220" stroke="#a78bfa" strokeWidth="2" fill="none" markerEnd="url(#arr-auth)" />
          <text x="515" y="195" fill="#a78bfa" fontSize="12" fontWeight="bold">JWT Token</text>

          <path d="M 530 260 L 700 120" stroke="#22c55e" strokeWidth="2" fill="none" markerEnd="url(#arr-allow)" />
          <text x="615" y="180" fill="#22c55e" fontSize="12" fontWeight="bold">Allowed</text>

          <path d="M 530 260 L 700 260" stroke="#22c55e" strokeWidth="2" fill="none" markerEnd="url(#arr-allow)" />
          <text x="615" y="250" fill="#22c55e" fontSize="12" fontWeight="bold">Allowed</text>

          <path d="M 530 260 L 700 400" stroke="#22c55e" strokeWidth="2" fill="none" markerEnd="url(#arr-allow)" />
          <text x="615" y="340" fill="#22c55e" fontSize="12" fontWeight="bold">Allowed</text>

          <path d="M 450 300 L 450 450 L 550 450" stroke="#f87171" strokeWidth="2" fill="none" strokeDasharray="4 4" markerEnd="url(#arr-deny)" />
          <text x="460" y="440" fill="#f87171" fontSize="12" fontWeight="bold">Denied</text>

          {/* Nodes */}
          {/* Remote Employee */}
          <g onClick={() => setActiveNode('remote')} className="transition-transform hover:opacity-80">
            <rect x="20" y="220" width="100" height="80" rx="10" className={`fill-gray-100 dark:fill-gray-800 stroke-2 ${activeNode === 'remote' ? 'stroke-indigo-500' : 'stroke-gray-300 dark:stroke-gray-700'}`} />
            <text x="70" y="260" className="fill-gray-800 dark:fill-gray-200" fontSize="14" fontWeight="bold" textAnchor="middle">Remote User</text>
            <text x="70" y="280" className="fill-gray-500 dark:fill-gray-400" fontSize="10" textAnchor="middle">(Untrusted)</text>
          </g>

          {/* Internet */}
          <g onClick={() => setActiveNode('internet')} className="transition-transform hover:opacity-80">
            <rect x="250" y="220" width="80" height="80" rx="40" className={`fill-transparent stroke-gray-400 stroke-2 stroke-dasharray-4 ${activeNode === 'internet' ? 'stroke-indigo-500' : ''}`} />
            <text x="290" y="265" className="fill-gray-500 dark:fill-gray-400" fontSize="14" fontWeight="bold" textAnchor="middle">Internet</text>
          </g>

          {/* IDP */}
          <g onClick={() => setActiveNode('idp')} className="transition-transform hover:opacity-80">
            <rect x="450" y="60" width="120" height="80" rx="10" className={`fill-purple-50 dark:fill-purple-900/30 stroke-2 ${activeNode === 'idp' ? 'stroke-indigo-500' : 'stroke-purple-300 dark:stroke-purple-700'}`} />
            <text x="510" y="100" className="fill-purple-800 dark:fill-purple-300" fontSize="14" fontWeight="bold" textAnchor="middle">Identity Provider</text>
            <text x="510" y="120" className="fill-purple-600 dark:fill-purple-400" fontSize="10" textAnchor="middle">(MFA & SSO)</text>
          </g>

          {/* Policy Engine */}
          <g onClick={() => setActiveNode('policy')} className="transition-transform hover:opacity-80">
            <rect x="410" y="220" width="120" height="80" rx="10" className={`fill-teal-50 dark:fill-teal-900/30 stroke-2 ${activeNode === 'policy' ? 'stroke-indigo-500' : 'stroke-teal-300 dark:stroke-teal-700'}`} />
            <text x="470" y="260" className="fill-teal-800 dark:fill-teal-300" fontSize="14" fontWeight="bold" textAnchor="middle">Policy Engine</text>
            <text x="470" y="280" className="fill-teal-600 dark:fill-teal-400" fontSize="10" textAnchor="middle">(ZTNA Gateway)</text>
          </g>

          {/* HR */}
          <g onClick={() => setActiveNode('hr')} className="transition-transform hover:opacity-80">
            <rect x="700" y="80" width="120" height="80" rx="10" className={`fill-blue-50 dark:fill-blue-900/30 stroke-2 ${activeNode === 'hr' ? 'stroke-indigo-500' : 'stroke-blue-300 dark:stroke-blue-700'}`} />
            <text x="760" y="125" className="fill-blue-800 dark:fill-blue-300" fontSize="14" fontWeight="bold" textAnchor="middle">HR System</text>
          </g>

          {/* Finance */}
          <g onClick={() => setActiveNode('finance')} className="transition-transform hover:opacity-80">
            <rect x="700" y="220" width="120" height="80" rx="10" className={`fill-amber-50 dark:fill-amber-900/30 stroke-2 ${activeNode === 'finance' ? 'stroke-indigo-500' : 'stroke-amber-300 dark:stroke-amber-700'}`} />
            <text x="760" y="265" className="fill-amber-800 dark:fill-amber-300" fontSize="14" fontWeight="bold" textAnchor="middle">Finance System</text>
          </g>

          {/* Eng */}
          <g onClick={() => setActiveNode('eng')} className="transition-transform hover:opacity-80">
            <rect x="700" y="360" width="120" height="80" rx="10" className={`fill-green-50 dark:fill-green-900/30 stroke-2 ${activeNode === 'eng' ? 'stroke-indigo-500' : 'stroke-green-300 dark:stroke-green-700'}`} />
            <text x="760" y="405" className="fill-green-800 dark:fill-green-300" fontSize="14" fontWeight="bold" textAnchor="middle">Engineering</text>
          </g>

          {/* Denied */}
          <g onClick={() => setActiveNode('denied')} className="transition-transform hover:opacity-80">
            <rect x="550" y="420" width="120" height="60" rx="10" className={`fill-transparent stroke-red-400 stroke-2 stroke-dasharray-4 ${activeNode === 'denied' ? 'stroke-indigo-500' : ''}`} />
            <text x="610" y="455" className="fill-red-500" fontSize="14" fontWeight="bold" textAnchor="middle">Request Denied</text>
          </g>
        </svg>

        {activeNode && (
          <div className="absolute bottom-6 right-6 left-6 md:left-auto md:w-96 bg-zinc-900/90 dark:bg-zinc-800/90 backdrop-blur-md border border-zinc-700/50 rounded-xl p-5 shadow-2xl animate-in slide-in-from-bottom-5 z-20">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-white uppercase tracking-wider text-sm">{activeNode.toUpperCase()} NODE</h4>
              <button onClick={() => setActiveNode(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {TOOLTIPS[activeNode]}
            </p>
          </div>
        )}
      </div>

      <div className="bg-white/60 dark:bg-zinc-900/50 backdrop-blur-xl px-6 py-4 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 flex flex-wrap gap-6 items-center shadow-sm">
        <span className="text-sm font-bold text-gray-900 dark:text-white">Legend:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-400"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Identity Layer</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-teal-400"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Control Plane</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-400"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Data Plane (Resources)</span>
        </div>
      </div>
    </div>
  );
}
