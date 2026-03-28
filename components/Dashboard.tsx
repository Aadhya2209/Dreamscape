import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Moon, Star, Calendar, Clock, Activity, Plus, Sparkles } from 'lucide-react';
import { SleepLog } from '../types';

interface DashboardProps {
  logs: SleepLog[];
  onAddLog: (log: SleepLog) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ logs, onAddLog }) => {
  const [showLogForm, setShowLogForm] = useState(false);
  
  const chartData = logs.length > 0 
    ? [...logs].reverse().slice(-7)
    : [
        { date: 'MON', duration: 7.5 },
        { date: 'TUE', duration: 6.8 },
        { date: 'WED', duration: 8.2 },
        { date: 'THU', duration: 7.1 },
        { date: 'FRI', duration: 6.5 },
        { date: 'SAT', duration: 9.0 },
        { date: 'SUN', duration: 8.5 },
      ];

  const averageQuality = logs.length > 0 
    ? (logs.reduce((acc, l) => acc + l.quality, 0) / logs.length).toFixed(1)
    : "4.2";

  const averageDuration = logs.length > 0
    ? (logs.reduce((acc, l) => acc + l.duration, 0) / logs.length).toFixed(1)
    : "7.4";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-in {
          animation: fadeIn 1s ease-out;
        }
        
        .glass-panel {
          background: linear-gradient(
            135deg,
            rgba(15, 35, 65, 0.5) 0%,
            rgba(10, 25, 47, 0.4) 100%
          );
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.15),
            0 0 40px rgba(99, 179, 237, 0.1);
          position: relative;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .glass-panel:hover {
          border-color: rgba(147, 197, 253, 0.3);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.2),
            0 0 50px rgba(99, 179, 237, 0.2);
        }
        
        .cosmic-button {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .cosmic-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(147, 197, 253, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .cosmic-button:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .cosmic-button:hover {
          box-shadow: 
            0 0 20px rgba(147, 197, 253, 0.5),
            0 0 40px rgba(147, 197, 253, 0.3),
            inset 0 0 20px rgba(147, 197, 253, 0.2);
          border-color: rgba(147, 197, 253, 0.6);
          transform: translateY(-2px);
        }
        
        .stat-card {
          transition: all 0.3s ease;
        }
        
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.5),
            0 0 30px rgba(147, 197, 253, 0.2);
        }
        
        .log-item {
          transition: all 0.3s ease;
        }
        
        .log-item:hover {
          background: rgba(147, 197, 253, 0.05);
          transform: translateX(4px);
        }
        
        input[type="time"] {
          color-scheme: dark;
        }
        
        select {
          color-scheme: dark;
        }
        
        .glow-text {
          text-shadow: 
            0 0 10px rgba(147, 197, 253, 0.3),
            0 0 20px rgba(147, 197, 253, 0.2);
        }
      `}</style>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Clock size={16} />} label="Total Rest" value={`${averageDuration}h`} trend="+0.4" />
        <StatCard icon={<Star size={16} />} label="Clarity" value={`${averageQuality}/5`} trend="+0.1" />
        <StatCard icon={<Calendar size={16} />} label="Rhythm" value="84%" trend="-2%" />
        <StatCard icon={<Activity size={16} />} label="Stardust" value="2.5mg" trend="+10%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="title-font text-lg font-bold tracking-widest uppercase glow-text">Rest Cycles</h3>
              <p className="text-[9px] uppercase tracking-widest text-white/40">Luminous intensity over time</p>
            </div>
            <select className="bg-white/5 border border-white/10 text-[9px] uppercase tracking-widest px-3 py-2 rounded-lg outline-none text-white/70 hover:bg-white/10 hover:border-white/20 transition-all">
              <option>Solar Week</option>
              <option>Lunar Cycle</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorDur" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#63b3ed" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#63b3ed" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(147, 197, 253, 0.05)" />
                <XAxis dataKey="date" stroke="rgba(147, 197, 253, 0.3)" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(147, 197, 253, 0.3)" fontSize={9} tickLine={false} axisLine={false} unit="h" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(10, 25, 47, 0.95)', 
                    border: '1px solid rgba(147, 197, 253, 0.2)', 
                    borderRadius: '12px', 
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)'
                  }}
                  itemStyle={{ color: '#f8fafc', fontSize: '10px', textTransform: 'uppercase' }}
                />
                <Area type="monotone" dataKey="duration" stroke="rgba(147, 197, 253, 0.7)" strokeWidth={2} fillOpacity={1} fill="url(#colorDur)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Card */}
        <div className="glass-panel rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-6 group">
           <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shadow-2xl transition-all group-hover:scale-110 group-hover:border-white/30 duration-700 group-hover:shadow-[0_0_30px_rgba(147,197,253,0.3)]">
              <Plus size={32} className="text-white/80 group-hover:text-white transition-colors" />
           </div>
           <div>
             <h3 className="title-font text-lg font-bold tracking-widest uppercase mb-2 glow-text">Sync Data</h3>
             <p className="text-[10px] tracking-widest uppercase text-white/50 leading-relaxed">Quantify your journey through the void.</p>
           </div>
           <button 
             onClick={() => setShowLogForm(true)}
             className="w-full py-4 border border-white/10 bg-white/5 cosmic-button transition-all rounded-xl font-bold text-[10px] tracking-[0.2em] uppercase relative z-10"
           >
             Record Session
           </button>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="title-font text-lg font-bold tracking-widest uppercase glow-text">Chronicles</h3>
        <div className="glass-panel rounded-3xl divide-y divide-white/5 overflow-hidden">
          {logs.length === 0 ? (
            <div className="p-12 text-center text-white/30 uppercase tracking-widest text-xs font-bold">No celestial events recorded.</div>
          ) : (
            logs.map(log => (
              <div key={log.id} className="flex items-center justify-between p-6 log-item">
                <div className="flex items-center gap-6">
                  <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center">
                    <Moon size={16} className="text-white/50" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/90">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
                    <div className="text-[9px] tracking-widest uppercase text-white/40 mt-1">{log.bedtime} - {log.wakeTime}</div>
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-sm font-bold tracking-widest text-white/90">{log.duration}h</div>
                   <div className="flex gap-1 justify-end mt-1 opacity-50">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={8} className={i < log.quality ? "fill-white text-white" : "text-transparent border border-white/30"} />
                      ))}
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showLogForm && (
        <LogModal onClose={() => setShowLogForm(false)} onSave={onAddLog} />
      )}
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; trend: string }> = ({ icon, label, value, trend }) => (
  <div className="glass-panel stat-card p-6 rounded-2xl relative group overflow-hidden">
    <div className="flex items-center justify-between mb-4">
      <div className="w-8 h-8 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg text-white/70 group-hover:border-white/20 transition-all">{icon}</div>
      <span className={`text-[9px] font-bold tracking-widest ${trend.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
        {trend}
      </span>
    </div>
    <div className="text-xl font-bold tracking-widest mb-1 text-white/95">{value}</div>
    <div className="text-[9px] uppercase tracking-widest text-white/40 font-bold">{label}</div>
    <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
       <Sparkles size={8} className="text-white/30" />
    </div>
  </div>
);

const LogModal: React.FC<{ onClose: () => void; onSave: (log: SleepLog) => void }> = ({ onClose, onSave }) => {
  const [bedtime, setBedtime] = useState("22:30");
  const [waketime, setWaketime] = useState("07:00");
  const [quality, setQuality] = useState(4);

  const handleSave = () => {
    const [bH, bM] = bedtime.split(':').map(Number);
    const [wH, wM] = waketime.split(':').map(Number);
    let duration = (wH - bH) + (wM - bM) / 60;
    if (duration < 0) duration += 24;

    onSave({
      id: Math.random().toString(36).substr(2, 9),
      bedtime,
      wakeTime: waketime,
      quality,
      duration: parseFloat(duration.toFixed(1)),
      date: new Date().toISOString()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-500">
      <style>{`
        @keyframes modalSlide {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .modal-content {
          animation: modalSlide 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
      <div className="glass-panel modal-content w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-white/20">
        <div className="p-8 border-b border-white/10 flex justify-between items-center">
          <h3 className="title-font text-lg font-bold tracking-widest uppercase glow-text">New Log</h3>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors text-xl leading-none">✕</button>
        </div>
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-bold">Departure</label>
              <input 
                type="time" 
                value={bedtime}
                onChange={e => setBedtime(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-white/40 focus:bg-white/10 transition-all text-sm text-white/90" 
              />
            </div>
            <div className="space-y-3">
              <label className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-bold">Return</label>
              <input 
                type="time" 
                value={waketime}
                onChange={e => setWaketime(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-white/40 focus:bg-white/10 transition-all text-sm text-white/90" 
              />
            </div>
          </div>

          <div className="space-y-4">
             <label className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-bold">Clarity Score</label>
             <div className="flex justify-between gap-3">
                {[1, 2, 3, 4, 5].map(num => (
                  <button 
                    key={num}
                    onClick={() => setQuality(num)}
                    className={`flex-1 py-4 rounded-xl border transition-all duration-300 text-xs font-bold ${
                      quality === num 
                        ? 'bg-white/10 border-white/40 text-white shadow-[0_0_20px_rgba(147,197,253,0.3)]' 
                        : 'bg-white/5 border-white/10 text-white/30 hover:border-white/20 hover:text-white/50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
             </div>
          </div>
        </div>
        <div className="p-8 bg-white/5 flex gap-4">
           <button 
             onClick={handleSave}
             className="w-full py-4 border border-white/20 bg-white/10 cosmic-button transition-all rounded-xl title-font font-bold text-[10px] tracking-[0.3em] uppercase relative z-10"
           >
             Commit to Space
           </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;