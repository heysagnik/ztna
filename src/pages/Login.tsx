import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { USERS } from '../data/mockData';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = USERS.find(u => u.email === email && u.password === password);
    if (!user) {
      setError('Invalid email or password');
      return;
    }

    navigate('/verify-otp', { state: { user } });
  };

  const autofill = (index: number) => {
    setEmail(USERS[index].email);
    setPassword(USERS[index].password || '');
    setError('');
  };

  return (
    <div className="min-h-screen flex items-stretch bg-[#fafafa] dark:bg-[#09090b] relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 dark:bg-indigo-500/10 blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 dark:bg-emerald-500/10 blur-[120px]"></div>
      </div>

      <div className="hidden lg:flex w-1/2 bg-indigo-50 dark:bg-zinc-950 border-r border-indigo-100/50 dark:border-zinc-800 text-zinc-900 dark:text-white p-12 flex-col justify-center relative overflow-hidden z-10 shadow-[20px_0_40px_rgba(0,0,0,0.02)] dark:shadow-[20px_0_40px_rgba(0,0,0,0.3)]">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiPjxwYXRoIGQ9Ik0wIDI0SDBWMjRIMHoibWFzaz0idXJsKCNtYXNrKSIvPjxwYXRoIGQ9Ik0wIDI0SDI0TTAgMFYyNCIvPjwvc3ZnPg==')] opacity-[0.05] dark:opacity-20 filter invert dark:invert-0"></div>
        <div className="relative z-10 flex flex-col gap-6 max-w-lg">
          <Shield size={72} className="text-indigo-600 dark:text-indigo-500 drop-shadow-[0_0_15px_rgba(99,102,241,0.2)] dark:drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white m-0 leading-tight">Zero Trust<br/>Network Access</h1>
          <p className="text-xl text-indigo-700/60 dark:text-zinc-400 font-light">Every request verified. Every time.</p>
          <div className="space-y-4 mt-8">
            <div className="flex items-center gap-3 bg-white/50 dark:bg-indigo-800/50 p-4 rounded-xl border border-indigo-200/50 dark:border-indigo-700/50 shadow-sm dark:shadow-none backdrop-blur-sm">
              <ShieldCheck className="text-emerald-600 dark:text-green-400 shrink-0" size={24} />
              <span className="text-lg font-medium text-zinc-800 dark:text-zinc-100">No implicit trust</span>
            </div>
            <div className="flex items-center gap-3 bg-white/50 dark:bg-indigo-800/50 p-4 rounded-xl border border-indigo-200/50 dark:border-indigo-700/50 shadow-sm dark:shadow-none backdrop-blur-sm">
              <ShieldCheck className="text-emerald-600 dark:text-green-400 shrink-0" size={24} />
              <span className="text-lg font-medium text-zinc-800 dark:text-zinc-100">Per-request authorization</span>
            </div>
            <div className="flex items-center gap-3 bg-white/50 dark:bg-indigo-800/50 p-4 rounded-xl border border-indigo-200/50 dark:border-indigo-700/50 shadow-sm dark:shadow-none backdrop-blur-sm">
              <ShieldCheck className="text-emerald-600 dark:text-green-400 shrink-0" size={24} />
              <span className="text-lg font-medium text-zinc-800 dark:text-zinc-100">Micro-segmented access</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-16 lg:px-24 relative z-10">
        <div className="w-full max-w-md mx-auto bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl p-8 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.1)]">
          <div className="flex justify-center mb-8 lg:hidden">
            <Shield size={48} className="text-indigo-600 dark:text-indigo-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center lg:text-left">ZTNA Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 text-center lg:text-left">Secure authentication required</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 ml-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/50 dark:bg-zinc-950/50 border border-zinc-300/50 dark:border-zinc-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all dark:text-white backdrop-blur-sm shadow-inner"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 ml-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/50 dark:bg-zinc-950/50 border border-zinc-300/50 dark:border-zinc-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all pr-12 dark:text-white backdrop-blur-sm shadow-inner"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-lg border border-red-200 dark:border-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-0.5 active:scale-[0.98] mt-2"
            >
              Secure Sign In
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center">Quick Demo Login (Pre-fills form)</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => autofill(0)} className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium border border-purple-200 dark:border-purple-800 hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors">
                Admin
              </button>
              <button onClick={() => autofill(1)} className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-800 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                Employee
              </button>
              <button onClick={() => autofill(2)} className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-300 dark:border-gray-700 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">
                Guest
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
