
import React, { useState, useEffect } from 'react';
import { Wind, RotateCcw, Play, Pause, Sparkles } from 'lucide-react';

const BreathingExercise: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [timeLeft, setTimeLeft] = useState(6);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    let timer: any;
    if (isActive) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            if (phase === 'Inhale') {
              setPhase('Hold');
              return 7;
            } else if (phase === 'Hold') {
              setPhase('Exhale');
              return 8;
            } else {
              setPhase('Inhale');
              setCycles(c => c + 1);
              return 6;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phase]);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase('Inhale');
    setTimeLeft(6);
    setCycles(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] space-y-16 animate-in fade-in zoom-in duration-1000">
      <div className="text-center space-y-4">
        <h2 className="title-font text-3xl font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-4">
          Atmospheric Sync
        </h2>
        <p className="text-[9px] uppercase tracking-[0.4em] text-white/30 max-w-sm mx-auto leading-loose">
          Harmonize your biological rhythm with the stillness of the cosmos.
        </p>
      </div>

      <div className="relative flex items-center justify-center">
        {/* Orbit Rings */}
        <div className="absolute inset-0 border border-white/5 rounded-full scale-[1.4] animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute inset-0 border border-white/5 rounded-full scale-[1.8] animate-[spin_35s_linear_infinite_reverse]"></div>
        
        <div 
          className={`w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/10 transition-all duration-[2000ms] ease-in-out flex items-center justify-center relative ${
            isActive && phase === 'Inhale' ? 'scale-110' : 
            isActive && phase === 'Exhale' ? 'scale-90' : 'scale-100'
          }`}
        >
          {/* Inner Void */}
          <div 
            className={`transition-all duration-[2000ms] rounded-full flex flex-col items-center justify-center relative overflow-hidden ${
              phase === 'Inhale' ? 'bg-white/5 w-full h-full shadow-[inset_0_0_50px_rgba(255,255,255,0.05)]' : 
              phase === 'Hold' ? 'bg-white/10 w-full h-full animate-pulse shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]' : 
              'bg-white/2 w-2/3 h-2/3 shadow-none'
            }`}
          >
             <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <Sparkles size={100} className="absolute -top-10 -right-10 animate-pulse" />
             </div>
             <span className="title-font text-6xl font-light text-white mb-2 tracking-tighter">{timeLeft}</span>
             <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-white/40">{phase}</span>
          </div>
          
          {/* Progress Dot */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-10">
        <div className="flex gap-8">
          <button 
            onClick={handleToggle}
            className={`w-20 h-20 rounded-full border border-white/20 flex items-center justify-center transition-all duration-700 ${
              isActive ? 'bg-white/5 text-white/40' : 'bg-white/10 text-white hover:border-white/60 shadow-2xl shadow-white/5'
            }`}
          >
            {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          <button 
            onClick={handleReset}
            className="w-20 h-20 bg-white/2 border border-white/5 rounded-full flex items-center justify-center hover:bg-white/5 transition-all text-white/20 hover:text-white/60"
          >
            <RotateCcw size={28} />
          </button>
        </div>

        <div className="flex items-center gap-16">
           <div className="text-center group">
              <div className="text-[9px] text-white/20 font-bold uppercase tracking-widest mb-1 group-hover:text-white/40 transition-colors">Orbit Cycles</div>
              <div className="text-2xl font-light tracking-widest">{cycles}</div>
           </div>
           <div className="h-8 w-px bg-white/5"></div>
           <div className="text-center group">
              <div className="text-[9px] text-white/20 font-bold uppercase tracking-widest mb-1 group-hover:text-white/40 transition-colors">Phase State</div>
              <div className="text-sm font-bold uppercase tracking-widest">{isActive ? 'Active' : 'Static'}</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BreathingExercise;
