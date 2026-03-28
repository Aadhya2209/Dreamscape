import React, { useState } from 'react';
import { Sparkles, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { loginUser, registerUser } from '../api.ts';

interface LoginProps {
  onSkip: () => void;
}

const Login: React.FC<LoginProps> = ({ onSkip }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      let token: string;
      let user: any;

      if (mode === 'register') {
        if (!name.trim()) { setError('Name is required'); setIsLoading(false); return; }
        const result = await registerUser(name.trim(), email, password);
        setSuccess('Account created!');
        // Note: backend register doesn't return token/user, so login after
        const loginResult = await loginUser(email, password);
        token = loginResult.token;
        user = loginResult.user;
      } else {
        const result = await loginUser(email, password);
        token = result.token;
        user = result.user;
      }

      localStorage.setItem('ds_token', token);
      localStorage.setItem('ds_user', JSON.stringify(user));
      setSuccess('Welcome to Dreamscape! Redirecting...');
      await new Promise(r => setTimeout(r, 1500));
      // Reload or navigate to dashboard
      window.location.reload();
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative">
      <style>{`
        @keyframes loginFadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .login-fade-in { animation: loginFadeIn 0.8s ease-out; }
        .icon-pulse { animation: iconPulse 3s ease-in-out infinite; }
        @keyframes iconPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        .icon-glow { filter: drop-shadow(0 0 20px rgba(192, 132, 252, 0.6)); }
        .login-card {
          background: linear-gradient(135deg, rgba(20, 10, 50, 0.7) 0%, rgba(10, 5, 30, 0.6) 100%);
          backdrop-filter: blur(32px) saturate(180%);
          border: 1px solid rgba(192, 132, 252, 0.2);
          box-shadow: 0 8px 48px rgba(0,0,0,0.6), inset 0 1px 0 rgba(192,132,252,0.15), 0 0 60px rgba(139,92,246,0.15);
        }
        .login-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          transition: all 0.3s ease;
        }
        .login-input:focus {
          border-color: rgba(192,132,252,0.5);
          background: rgba(192,132,252,0.05);
          box-shadow: 0 0 20px rgba(192,132,252,0.1);
          outline: none;
        }
        .login-btn {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg, rgba(139,92,246,0.3), rgba(168,85,247,0.2));
          border: 1px solid rgba(192,132,252,0.4);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .login-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, rgba(139,92,246,0.5), rgba(168,85,247,0.4));
          box-shadow: 0 0 30px rgba(192,132,252,0.4), inset 0 0 20px rgba(192,132,252,0.1);
          border-color: rgba(192,132,252,0.7);
          transform: translateY(-2px);
        }
        .login-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .tab-btn { transition: all 0.3s ease; }
        .tab-btn.active {
          border-color: rgba(192,132,252,0.5);
          color: white;
          background: rgba(192,132,252,0.1);
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
        .error-shake { animation: shake 0.4s ease; }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
      `}</style>

      <div className="mb-6 icon-pulse">
        <div className="relative icon-glow">
          <Sparkles size={40} className="text-purple-300" />
        </div>
      </div>
      <h1 className="title-font text-3xl md:text-4xl font-bold tracking-[0.3em] uppercase mb-2 text-white login-fade-in glow-text">
        Dreamscape
      </h1>
      <p className="text-[9px] uppercase tracking-[0.4em] text-white/40 mb-8 login-fade-in">
        {mode === 'login' ? 'Enter Your Dream Realm' : 'Create Your Dream Identity'}
      </p>

      {/* Tab Toggle */}
      <div className="flex gap-2 mb-6 login-fade-in">
        <button
          className={`tab-btn px-6 py-2 rounded-xl border border-white/10 text-[9px] font-bold uppercase tracking-widest text-white/40 ${mode === 'login' ? 'active' : ''}`}
          onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
        >Login</button>
        <button
          className={`tab-btn px-6 py-2 rounded-xl border border-white/10 text-[9px] font-bold uppercase tracking-widest text-white/40 ${mode === 'register' ? 'active' : ''}`}
          onClick={() => { setMode('register'); setError(''); setSuccess(''); }}
        >Register</button>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 login-fade-in login-card p-8 rounded-3xl">

        {/* Name field (register only) */}
        {mode === 'register' && (
          <div className="relative">
            <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="FULL NAME"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="login-input w-full rounded-xl pl-10 pr-4 py-4 text-xs tracking-widest placeholder:text-white/20 text-white/80"
              required
            />
          </div>
        )}

        {/* Email */}
        <div className="relative">
          <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="email"
            placeholder="EMAIL ADDRESS"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input w-full rounded-xl pl-10 pr-4 py-4 text-xs tracking-widest placeholder:text-white/20 text-white/80"
            required
          />
        </div>

        {/* Password */}
        <div className="relative">
          <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input w-full rounded-xl pl-10 pr-10 py-4 text-xs tracking-widest placeholder:text-white/20 text-white/80"
            required
            minLength={6}
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="error-shake text-xs text-red-400/90 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-left">
            ⚠ {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="text-xs text-emerald-400/90 bg-emerald-400/10 border border-emerald-400/20 rounded-xl px-4 py-3 text-left">
            ✓ {success}
          </div>
        )}

        <button type="submit" disabled={isLoading} className="login-btn w-full py-4 rounded-xl font-bold text-[10px] tracking-[0.3em] uppercase flex items-center justify-center gap-3 text-white">
          {isLoading ? (
            <>
              <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              {mode === 'register' ? 'Creating Realm...' : 'Accessing Void...'}
            </>
          ) : (
            mode === 'register' ? 'Create Account' : 'Enter Dreamscape'
          )}
        </button>
      </form>

      <button
        onClick={onSkip}
        className="mt-6 text-white/30 hover:text-white/60 text-[9px] uppercase tracking-widest transition-colors"
      >
        Continue without account →
      </button>

      <div className="fixed bottom-10 flex gap-12 text-[9px] tracking-[0.2em] uppercase text-white/20 font-bold">
        <div className="flex items-center gap-2"><div className="w-1 h-1 bg-purple-400/40 rounded-full animate-pulse"></div><span>Secure Portal</span></div>
        <div className="flex items-center gap-2"><div className="w-1 h-1 bg-purple-400/40 rounded-full animate-pulse"></div><span>Encrypted</span></div>
      </div>
    </div>
  );
};

export default Login;