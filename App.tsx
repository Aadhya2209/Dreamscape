import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import {
  Moon,
  Music,
  Wind,
  Users,
  Settings as SettingsIcon,
  Plus,
  Zap,
  Compass,
  Sparkles,
  Sword,
  Bot,
  LogOut
} from 'lucide-react';
import { AppTab, SleepLog, DreamEntry, UserStats } from './types';
import Dashboard from './components/Dashboard';
import DreamJournal from './components/DreamJournal';
import Soundscapes from './components/Soundscapes';
import BreathingExercise from './components/BreathingExercise';
import Social from './components/Social';
import RPGSection from './components/RPGSection';
import AICoach from './components/AICoach';
import Settings from './components/Settings';
import Login from './components/Login';
import { loginUser, fetchDreams, fetchSleepLogs, createDream, createSleepLog, fetchUserProfile } from './api';

// ─── Landing Page ───────────────────────────────────────────────
const LandingPage: React.FC<{ onExplore: () => void; onLogin: () => void }> = ({ onExplore, onLogin }) => (
  <div className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative">
    <style>{`
      .landing-fade-in { animation: landingFadeIn 1.5s ease-out; }
      @keyframes landingFadeIn {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .icon-pulse { animation: iconPulse 3s ease-in-out infinite; }
      @keyframes iconPulse {
        0%, 100% { transform: scale(1); opacity: 0.8; }
        50% { transform: scale(1.1); opacity: 1; }
      }
      .icon-glow { filter: drop-shadow(0 0 20px rgba(192, 132, 252, 0.6)); }
      .explore-button {
        position: relative; overflow: hidden;
        border: 1px solid rgba(192, 132, 252, 0.3);
        background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(168, 85, 247, 0.05));
        transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .explore-button::before {
        content: ''; position: absolute; top: 0; left: -100%;
        width: 100%; height: 100%;
        background: linear-gradient(90deg, transparent, rgba(192, 132, 252, 0.3), transparent);
        transition: left 0.7s;
      }
      .explore-button:hover::before { left: 100%; }
      .explore-button:hover {
        border-color: rgba(192, 132, 252, 0.7);
        box-shadow: 0 0 30px rgba(192, 132, 252, 0.4), inset 0 0 20px rgba(192, 132, 252, 0.1);
        transform: translateY(-2px);
      }
      .login-button {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
        transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .login-button::before {
        content: ''; position: absolute; top: 0; left: -100%;
        width: 100%; height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        transition: left 0.7s;
      }
      .login-button:hover::before { left: 100%; }
      .login-button:hover {
        border-color: rgba(255, 255, 255, 0.7);
        box-shadow: 0 0 30px rgba(255, 255, 255, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.1);
        transform: translateY(-2px);
      }
    `}</style>
    <div className="absolute top-10 flex gap-8 text-[10px] tracking-[0.2em] uppercase text-white/40 font-bold hidden md:flex landing-fade-in">
      <span>Imagine</span><span>Create</span><span>Explore</span>
    </div>
    <div className="mb-8 icon-pulse">
      <div className="relative icon-glow"><Sparkles size={48} className="text-purple-300" /></div>
    </div>
    <h1 className="title-font text-5xl md:text-7xl font-bold tracking-[0.3em] uppercase mb-4 text-white landing-fade-in glow-text">Dreamscape</h1>
    <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-white/60 mb-8 landing-fade-in">In the Sky</p>
    <p className="max-w-md text-sm md:text-base text-white/50 italic font-light mb-12 leading-relaxed landing-fade-in">
      "Imagine you could map the universe of your rest. <br/>
      Imagine no more. Journey into your deep subconscious or explore what others around you have created."
    </p>
    <div className="flex gap-4">
      <button onClick={onExplore} className="explore-button px-12 py-4 rounded-xl group relative">
        <span className="relative z-10 title-font text-xs tracking-[0.3em] font-bold text-white transition-colors">Create & Explore</span>
      </button>
      <button onClick={onLogin} className="login-button px-12 py-4 rounded-xl group relative">
        <span className="relative z-10 title-font text-xs tracking-[0.3em] font-bold text-white transition-colors">Login</span>
      </button>
    </div>
    <div className="fixed bottom-10 flex gap-12 text-[9px] tracking-[0.2em] uppercase text-white/30 font-bold landing-fade-in">
      <div className="flex items-center gap-2"><div className="w-1 h-1 bg-purple-400/40 rounded-full animate-pulse"></div><span>Beta v1.0</span></div>
      <div className="flex items-center gap-2"><div className="w-1 h-1 bg-purple-400/40 rounded-full animate-pulse"></div><span>Celestial Network</span></div>
    </div>
  </div>
);

// ─── NavItem ────────────────────────────────────────────────────
const NavItem: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`nav-item w-full flex items-center gap-3 p-3 rounded-xl border ${active ? 'nav-item-active text-white' : 'text-white/40 hover:text-white/80 border-transparent'}`}>
    <div className={active ? 'text-purple-300' : 'text-inherit'}>{icon}</div>
    <span className="hidden md:block font-bold text-[10px] uppercase tracking-widest">{label}</span>
  </button>
);

// ─── Route-to-Tab mapping ───────────────────────────────────────
const routeToTab: Record<string, string> = {
  '/dashboard': 'dashboard',
  '/rpg': 'rpg',
  '/coach': 'coach',
  '/dreams': 'dreams',
  '/sounds': 'sounds',
  '/breathe': 'breathe',
  '/social': 'social',
  '/settings': 'settings',
};

// ─── Main Layout with Sidebar ───────────────────────────────────
const MainLayout: React.FC<{
  currentUser: any;
  isLoggedIn: boolean;
  stats: UserStats;
  onLogout: () => void;
  children: React.ReactNode;
}> = ({ currentUser, isLoggedIn, stats, onLogout, children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentTab = routeToTab[location.pathname] || 'dashboard';

  return (
    <div className="flex h-screen text-gray-200 overflow-hidden animate-in fade-in duration-1000">
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-in.fade-in { animation: fadeIn 1s ease-out; }
        .nav-item { position: relative; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .nav-item-active {
          background: linear-gradient(135deg, rgba(192,132,252,0.15) 0%, rgba(139,92,246,0.1) 100%);
          border: 1px solid rgba(192,132,252,0.4);
          box-shadow: 0 0 20px rgba(192,132,252,0.2), inset 0 0 15px rgba(192,132,252,0.05);
        }
        .nav-item-active::before {
          content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
          width: 3px; height: 60%;
          background: linear-gradient(to bottom, transparent, rgba(192,132,252,1), transparent);
          border-radius: 0 2px 2px 0;
        }
        .nav-item:not(.nav-item-active):hover { background: rgba(192,132,252,0.05); border: 1px solid rgba(192,132,252,0.15); transform: translateX(4px); }
        .sidebar-logo { transition: all 0.3s ease; }
        .sidebar-logo:hover { transform: scale(1.05); }
        .sidebar-logo-icon { background: linear-gradient(135deg, rgba(192,132,252,0.2) 0%, rgba(139,92,246,0.15) 100%); border: 1px solid rgba(192,132,252,0.3); box-shadow: 0 0 20px rgba(139,92,246,0.3); transition: all 0.3s ease; }
        .sidebar-logo:hover .sidebar-logo-icon { box-shadow: 0 0 30px rgba(139,92,246,0.5); border-color: rgba(192,132,252,0.5); }
        .streak-badge { background: linear-gradient(135deg, rgba(251,191,36,0.15) 0%, rgba(245,158,11,0.1) 100%); border: 1px solid rgba(251,191,36,0.3); box-shadow: 0 0 20px rgba(251,191,36,0.2); }
        .user-avatar { background: linear-gradient(135deg, rgba(192,132,252,0.2) 0%, rgba(139,92,246,0.15) 100%); border: 1px solid rgba(192,132,252,0.3); transition: all 0.3s ease; }
        .user-avatar:hover { box-shadow: 0 0 20px rgba(192,132,252,0.4); border-color: rgba(192,132,252,0.5); transform: scale(1.05); }
        .header-glow { text-shadow: 0 0 15px rgba(192,132,252,0.4), 0 0 30px rgba(168,85,247,0.2); }
      `}</style>

      {/* Sidebar */}
      <nav className="w-20 md:w-64 glass-panel border-r border-white/10 flex flex-col items-center md:items-stretch py-6 px-4 z-20">
        <div className="sidebar-logo flex items-center gap-3 px-2 mb-10 cursor-pointer" onClick={() => navigate('/')}>
          <div className="sidebar-logo-icon p-2 rounded-xl"><Moon className="w-6 h-6 text-purple-300" /></div>
          <h1 className="title-font text-lg font-bold hidden md:block tracking-[0.2em] uppercase text-white/90">DreamScape</h1>
        </div>
        <div className="flex-1 space-y-2">
          <NavItem icon={<Compass size={20} />} label="Overview" active={currentTab === 'dashboard'} onClick={() => navigate('/dashboard')} />
          <NavItem icon={<Sword size={20} />} label="Sleep RPG" active={currentTab === 'rpg'} onClick={() => navigate('/rpg')} />
          <NavItem icon={<Bot size={20} />} label="AI Oracle" active={currentTab === 'coach'} onClick={() => navigate('/coach')} />
          <NavItem icon={<Plus size={20} />} label="Dream Log" active={currentTab === 'dreams'} onClick={() => navigate('/dreams')} />
          <NavItem icon={<Music size={20} />} label="Soundscapes" active={currentTab === 'sounds'} onClick={() => navigate('/sounds')} />
          <NavItem icon={<Wind size={20} />} label="Breathing" active={currentTab === 'breathe'} onClick={() => navigate('/breathe')} />
          <NavItem icon={<Users size={20} />} label="Buddies" active={currentTab === 'social'} onClick={() => navigate('/social')} />
        </div>
        <div className="mt-auto pt-6 border-t border-white/10">
          <NavItem icon={<SettingsIcon size={20} />} label="Settings" active={currentTab === 'settings'} onClick={() => navigate('/settings')} />
          {isLoggedIn && (
            <button onClick={onLogout} className="nav-item w-full flex items-center gap-3 p-3 rounded-xl border border-transparent text-red-400/60 hover:text-red-400 mt-2">
              <LogOut size={20} />
              <span className="hidden md:block font-bold text-[10px] uppercase tracking-widest">Logout</span>
            </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <div className="max-w-6xl mx-auto p-6 md:p-10 pb-24">
          <header className="flex justify-between items-center mb-12">
            <div>
              <h2 className="title-font text-3xl font-bold uppercase tracking-widest header-glow text-white">Starlit Haven</h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50 mt-1">Planetary alignment: Optimal for rest</p>
            </div>
            <div className="flex gap-4">
              <div className="streak-badge hidden md:flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md">
                <Zap size={14} className="text-amber-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{stats.streak} Night Streak</span>
              </div>
              <div className="user-avatar w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs cursor-pointer text-white/90">
                {currentUser?.name ? currentUser.name.slice(0,2).toUpperCase() : (currentUser?.email ? currentUser.email.slice(0,2).toUpperCase() : 'JD')}
              </div>
            </div>
          </header>
          {children}
        </div>
      </main>
    </div>
  );
};

// ─── App Component ──────────────────────────────────────────────
const App: React.FC = () => {
  const navigate = useNavigate();

  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [stats, setStats] = useState<UserStats>({
    points: 0, level: 1, xp: 0, nextLevelXp: 1000,
    streak: 0, bestStreak: 0, class: 'Night Wolf', stamina: 85, wisdom: 60
  });
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>([]);
  const [dreams, setDreams] = useState<DreamEntry[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Auto-login if token exists
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('ds_token');
      const savedUser = localStorage.getItem('ds_user');

      if (token && savedUser) {
        try {
          const user = JSON.parse(savedUser);
          setCurrentUser(user);
          setIsLoggedIn(true);
          setStats({
            points: user.points ?? 0,
            level: user.level ?? 1,
            xp: user.xp ?? 0,
            nextLevelXp: user.nextLevelXp ?? 1000,
            streak: user.streak ?? 0,
            bestStreak: user.bestStreak ?? 0,
            class: user.class ?? 'Night Wolf',
            stamina: user.stamina ?? 85,
            wisdom: user.wisdom ?? 60
          });
          fetchDreams().then(setDreams).catch(console.error);
          fetchSleepLogs().then(setSleepLogs).catch(console.error);
        } catch (e) {
          console.error("Failed to restore session:", e);
          localStorage.removeItem('ds_token');
          localStorage.removeItem('ds_user');
        }
      }
      setIsInitializing(false);
    };

    initAuth();
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      const data = await loginUser(email, password);
      localStorage.setItem('ds_token', data.token);
      localStorage.setItem('ds_user', JSON.stringify(data.user));
      setCurrentUser(data.user);
      setIsLoggedIn(true);
      setStats(prev => ({
        ...prev,
        points: data.user.points || 0,
        level: data.user.level || 1,
        streak: data.user.streak || 0,
        bestStreak: data.user.bestStreak || 0,
      }));
      fetchDreams().then(setDreams).catch(console.error);
      fetchSleepLogs().then(setSleepLogs).catch(console.error);
      navigate('/dashboard');
    } catch (err: any) {
      alert(err.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ds_token');
    localStorage.removeItem('ds_user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setSleepLogs([]);
    setDreams([]);
    setStats({
      points: 0, level: 1, xp: 0, nextLevelXp: 1000,
      streak: 0, bestStreak: 0, class: 'Night Wolf', stamina: 85, wisdom: 60
    });
    navigate('/');
  };

  const addSleepLog = async (log: SleepLog) => {
    if (isLoggedIn) {
      try {
        const saved = await createSleepLog(log);
        setSleepLogs(prev => [saved, ...prev]);
      } catch (err) { console.error('Failed to save sleep log:', err); }
    } else {
      setSleepLogs(prev => [log, ...prev]);
    }
    setStats(prev => ({ ...prev, points: prev.points + 50, xp: prev.xp + 100, stamina: Math.min(100, prev.stamina + 20) }));
  };

  const addDream = async (dream: DreamEntry) => {
    if (isLoggedIn) {
      try {
        const saved = await createDream(dream);
        setDreams(prev => [saved, ...prev]);
      } catch (err) { console.error('Failed to save dream:', err); }
    } else {
      setDreams(prev => [dream, ...prev]);
    }
    setStats(prev => ({ ...prev, points: prev.points + 30, xp: prev.xp + 50, wisdom: Math.min(100, prev.wisdom + 15) }));
  };

  if (isInitializing) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <div className="text-white/50 text-sm uppercase tracking-widest animate-pulse">Loading Dreamscape...</div>
      </div>
    );
  }

  // Wrap a route's element with MainLayout
  const withLayout = (component: React.ReactNode) => (
    <MainLayout currentUser={currentUser} isLoggedIn={isLoggedIn} stats={stats} onLogout={handleLogout}>
      {component}
    </MainLayout>
  );

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage onExplore={() => navigate('/dashboard')} onLogin={() => navigate('/login')} />} />
      <Route path="/login" element={<Login onLogin={handleLogin} onSkip={() => navigate('/dashboard')} />} />

      {/* App Routes (with sidebar layout) */}
      <Route path="/dashboard" element={withLayout(<Dashboard logs={sleepLogs} onAddLog={addSleepLog} />)} />
      <Route path="/rpg" element={withLayout(<RPGSection stats={stats} />)} />
      <Route path="/coach" element={withLayout(<AICoach />)} />
      <Route path="/dreams" element={withLayout(<DreamJournal dreams={dreams} onAddDream={addDream} />)} />
      <Route path="/sounds" element={withLayout(<Soundscapes />)} />
      <Route path="/breathe" element={withLayout(<BreathingExercise />)} />
      <Route path="/social" element={withLayout(<Social />)} />
      <Route path="/settings" element={withLayout(<Settings />)} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;