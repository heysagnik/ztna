import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { generateFakeJWT } from '../utils/auth';
import { useAuth } from '../context/AuthContext';
import {VALID_OTP} from '../data/mockData';
import { ShieldAlert, Fingerprint, Laptop, Smartphone, AlertCircle } from 'lucide-react';

export default function OtpVerify() {
  const location = useLocation();
  const navigate = useNavigate();
  const { dispatch } = useAuth();
  
  const user = location.state?.user;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    setError(false);

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit on fill
    if (index === 5 && value !== '' && newOtp.every(v => v !== '')) {
      verifyOtp(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyOtp = (code: string) => {
    if (locked) return;

    if (code === VALID_OTP) {
      const token = generateFakeJWT(user);
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
      navigate('/dashboard', { replace: true });
    } else {
      setError(true);
      setAttempts(a => {
        const newAttempts = a + 1;
        if (newAttempts >= 3) {
          setLocked(true);
          setTimeout(() => {
            setLocked(false);
            setAttempts(0);
          }, 30000);
        }
        return newAttempts;
      });
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafa] dark:bg-[#09090b] px-4 relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[100px]"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[100px]"></div>
      </div>

      <div className="max-w-md w-full text-center relative z-10 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.1)]">
        <div className="mx-auto w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mb-6 border border-indigo-200 dark:border-indigo-800 shadow-sm">
          <Fingerprint size={32} />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Two-Factor Authentication</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Welcome, {user.name}. Please enter the verification code to continue.
        </p>

        <div className={`flex justify-center gap-2 sm:gap-3 mb-6 ${error ? 'animate-shake' : ''}`}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { inputRefs.current[i] = el; }}
              type="text"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              disabled={locked}
              className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-3xl font-bold bg-white/50 dark:bg-zinc-950/50 border rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all dark:text-white shadow-inner backdrop-blur-sm
                ${error ? 'border-rose-500 text-rose-500 focus:border-rose-500 focus:ring-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.2)]' : 'border-zinc-300/50 dark:border-zinc-700/50 focus:shadow-[0_0_15px_rgba(99,102,241,0.2)]'}
                ${locked ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            />
          ))}
        </div>

        {error && !locked && (
          <p className="text-red-500 dark:text-red-400 font-medium mb-4 text-sm bg-red-50 dark:bg-red-900/20 p-2 rounded-lg border border-red-200 dark:border-red-800 max-w-[80%] mx-auto">
            Invalid verification code. {3 - attempts} attempts remaining.
          </p>
        )}

        {locked && (
          <p className="flex items-center justify-center gap-2 text-red-600 dark:text-red-400 font-bold mb-4 bg-red-100 dark:bg-red-900/30 p-3 rounded-lg border border-red-200 dark:border-red-800">
            <ShieldAlert size={20} /> Too many failed attempts. Locked for 30s.
          </p>
        )}

        <div className="flex flex-col gap-6 mt-8">
          <div className="p-4 bg-zinc-50/50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col sm:flex-row items-center gap-4 text-left shadow-sm">
            <div className="p-3 bg-white dark:bg-gray-900 rounded-full shrink-0">
              {user.deviceOS === 'iOS' || user.deviceOS === 'Android' ? <Smartphone size={24} className="text-gray-500" /> : <Laptop size={24} className="text-gray-500" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white flex items-center justify-between">
                Device Information
                {user.deviceTrusted ? 
                  <span className="text-[10px] uppercase font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded-full">Trusted</span> : 
                  <span className="text-[10px] uppercase font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 px-2 py-0.5 rounded-full flex items-center gap-1"><AlertCircle size={10}/> Untrusted</span>
                }
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{user.deviceName} • {user.deviceOS}</p>
            </div>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {timeLeft > 0 ? (
              <span>Code expires in <span className="font-mono text-gray-900 dark:text-white">{timeLeft}s</span></span>
            ) : (
              <button 
                onClick={() => setTimeLeft(60)}
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium"
              >
                Resend Verification Code
              </button>
            )}
          </p>

          <p className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-2 rounded-md text-xs font-mono max-w-[80%] mx-auto border border-blue-200 dark:border-blue-800">
            Demo OTP: {VALID_OTP}
          </p>
        </div>
      </div>
    </div>
  );
}
