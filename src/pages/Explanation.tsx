import { Shield, Fingerprint, Lock, Briefcase, Activity, CheckCircle, Clock, Search, ExternalLink } from 'lucide-react';

export default function Explanation() {
  return (
    <div className="space-y-12 animate-in fade-in duration-500 max-w-5xl mx-auto pb-10">
      
      {/* Section 1: What is Zero Trust? */}
      <section>
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">What is Zero Trust?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Zero Trust is a security framework requiring all users, whether in or outside the organization's network, to be authenticated, authorized, and continuously validated for security configuration and posture before being granted or keeping access to applications and data.
          </p>
        </div>

        <div className="bg-indigo-600 dark:bg-indigo-900/50 rounded-xl p-6 mb-8 text-white flex flex-col md:flex-row items-center gap-6 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Shield size={120} />
          </div>
          <div className="p-4 bg-white/20 rounded-full shrink-0 relative z-10">
            <Lock size={40} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">"Never Trust, Always Verify"</h3>
            <p className="text-indigo-100">
              The core principle. There is no default trust for any entity—including users, devices, applications, and packets—regardless of what they are and their location on or off the corporate network.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-sm">
            <Fingerprint className="text-indigo-500 mb-4" size={32} />
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Verify Explicitly</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Always authenticate and authorize based on all available data points, including user identity, location, device health, service or workload, data classification, and anomalies.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-sm">
            <Briefcase className="text-indigo-500 mb-4" size={32} />
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Least Privilege</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Limit user access with just-in-time and just-enough-access (JIT/JEA), risk-based adaptive policies, and data protection to secure both data and productivity.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-sm">
            <Activity className="text-indigo-500 mb-4" size={32} />
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Assume Breach</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Minimize blast radius for breaches and prevent lateral movement by segmenting access by network, user, devices, and application awareness. Verify all sessions end-to-end.</p>
          </div>
        </div>
      </section>

      <hr className="border-gray-200 dark:border-gray-800" />

      {/* Section 2: Why VPN is Outdated */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Why the VPN is Outdated</h2>
        
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl">
            <div className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">2000s Era</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">The Perimeter Model</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Everyone inside the office building is trusted. Remote workers use a VPN to tunnel into the office network. Once inside the perimeter, they have wide access to everything.</p>
          </div>
          <div className="flex items-center justify-center -my-4 md:my-0">
            <div className="w-1 h-8 md:w-8 md:h-1 bg-indigo-500 hidden md:block"></div>
          </div>
          <div className="flex-1 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-200 dark:border-indigo-800/50 p-6 rounded-xl">
            <div className="text-sm font-bold text-indigo-400 dark:text-indigo-500 uppercase tracking-wider mb-2">2020s Era</div>
            <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-100 mb-4">The Cloud/Remote Era</h3>
            <p className="text-indigo-800 dark:text-indigo-300 text-sm">Apps have moved to the cloud. Users work from anywhere on diverse devices. The physical perimeter is gone. You can no longer trust a request just because it comes from a specific IP.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-4 p-4 rounded-lg bg-red-50 dark:bg-red-900/10 text-red-900 dark:text-red-200">
            <ExternalLink className="mt-1 text-red-500 shrink-0" size={20} />
            <div>
              <strong className="block mb-1">Broad Network Access</strong>
              <span className="text-sm opacity-80">A compromised VPN password gives attackers the keys to the entire kingdom.</span>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-orange-50 dark:bg-orange-900/10 text-orange-900 dark:text-orange-200">
            <Clock className="mt-1 text-orange-500 shrink-0" size={20} />
            <div>
              <strong className="block mb-1">Performance Bottlenecks</strong>
              <span className="text-sm opacity-80">Backhauling all traffic through a central VPN appliance causes latency and high bandwidth costs.</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-gray-200 dark:border-gray-800" />

      {/* Section 3: Benefits of Zero Trust */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Benefits of Zero Trust</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Better Security", icon: Shield, desc: "Mitigates credential theft and phishing by requiring MFA and device health checks." },
            { title: "Remote-Friendly", icon: ExternalLink, desc: "Connects users directly to applications without backhauling traffic through a datacenter." },
            { title: "Reduced Attack Surface", icon: Lock, desc: "Apps are hidden behind the ZTNA gateway and are not visible to the public internet." },
            { title: "Compliance-Ready", icon: CheckCircle, desc: "Enforces strict access controls required by SOC2, HIPAA, and ISO 27001." },
            { title: "Scalable Architecture", icon: Activity, desc: "Cloud-delivered gateways scale automatically without managing physical hardware." },
            { title: "Audit Visibility", icon: Search, desc: "Every single access request is logged and evaluatable for anomalies and reporting." },
          ].map(benefit => (
            <div key={benefit.title} className="p-5 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors">
              <benefit.icon className="text-indigo-500 mb-3" size={24} />
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">{benefit.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
