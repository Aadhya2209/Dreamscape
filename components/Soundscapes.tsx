import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, Music, CloudRain, Waves, Flame, TreePine, Wind, Zap } from 'lucide-react';

interface Sound {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  type: 'ASMR' | 'BINAURAL';
  freq?: number;
}

const SOUNDS: Sound[] = [
  { id: 'delta', name: 'Deep Sleep (Delta)', icon: <Zap />, color: 'text-indigo-400', type: 'BINAURAL', freq: 2 },
  { id: 'theta', name: 'Dream State (Theta)', icon: <Zap />, color: 'text-purple-400', type: 'BINAURAL', freq: 6 },
  { id: 'rain', name: 'Gentle Rain', icon: <CloudRain />, color: 'text-blue-400', type: 'ASMR' },
  { id: 'waves', name: 'Ocean Waves', icon: <Waves />, color: 'text-cyan-400', type: 'ASMR' },
  { id: 'fire', name: 'Campfire', icon: <Flame />, color: 'text-orange-400', type: 'ASMR' },
];

const Soundscapes: React.FC = () => {
  const [activeSounds, setActiveSounds] = useState<Record<string, number>>({});
  const audioContext = useRef<AudioContext | null>(null);
  const nodes = useRef<Record<string, { osc1?: OscillatorNode, osc2?: OscillatorNode, gain: GainNode }>>({});

  const toggleSound = (sound: Sound) => {
    setActiveSounds(prev => {
      const newSounds = { ...prev };
      if (newSounds[sound.id]) {
        delete newSounds[sound.id];
        stopSound(sound.id);
      } else {
        newSounds[sound.id] = 50;
        startSound(sound, 0.5);
      }
      return newSounds;
    });
  };

  const startSound = (sound: Sound, volume: number) => {
    if (!audioContext.current) {
        audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContext.current.state === 'suspended') audioContext.current.resume();

    const gain = audioContext.current.createGain();
    gain.gain.setValueAtTime(0, audioContext.current.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audioContext.current.currentTime + 1);
    gain.connect(audioContext.current.destination);

    if (sound.type === 'BINAURAL') {
      const leftOsc = audioContext.current.createOscillator();
      const rightOsc = audioContext.current.createOscillator();
      const leftGain = audioContext.current.createGain();
      const rightGain = audioContext.current.createGain();
      const merger = audioContext.current.createChannelMerger(2);

      leftOsc.frequency.setValueAtTime(200, audioContext.current.currentTime);
      rightOsc.frequency.setValueAtTime(200 + (sound.freq || 0), audioContext.current.currentTime);
      
      leftOsc.connect(leftGain);
      rightOsc.connect(rightGain);
      leftGain.connect(merger, 0, 0);
      rightGain.connect(merger, 0, 1);
      merger.connect(gain);

      leftOsc.start();
      rightOsc.start();
      nodes.current[sound.id] = { osc1: leftOsc, osc2: rightOsc, gain };
    } else {
      // Simple procedural ASMR approximation
      const osc = audioContext.current.createOscillator();
      osc.type = sound.id === 'fire' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(sound.id === 'rain' ? 80 : 60, audioContext.current.currentTime);
      osc.connect(gain);
      osc.start();
      nodes.current[sound.id] = { osc1: osc, gain };
    }
  };

  const stopSound = (id: string) => {
    if (nodes.current[id]) {
      nodes.current[id].gain.gain.linearRampToValueAtTime(0, audioContext.current!.currentTime + 0.5);
      setTimeout(() => {
        nodes.current[id].osc1?.stop();
        nodes.current[id].osc2?.stop();
        delete nodes.current[id];
      }, 500);
    }
  };

  return (
    <div className="space-y-8 animate-in zoom-in duration-500">
      <style>{`
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-in.zoom-in {
          animation: zoomIn 0.5s ease-out;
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
          transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .glass-panel:hover {
          border-color: rgba(147, 197, 253, 0.3);
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.2),
            0 0 50px rgba(99, 179, 237, 0.15);
          transform: translateY(-4px);
        }
        
        .sound-card-active {
          border-color: rgba(147, 197, 253, 0.4) !important;
          background: linear-gradient(
            135deg,
            rgba(99, 179, 237, 0.15) 0%,
            rgba(59, 130, 246, 0.1) 100%
          ) !important;
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.2),
            0 0 60px rgba(99, 179, 237, 0.3) !important;
          transform: translateY(-2px);
        }
        
        .sound-card-inactive {
          opacity: 0.5;
          filter: grayscale(0.7);
        }
        
        .sound-card-inactive:hover {
          opacity: 1;
          filter: grayscale(0);
        }
        
        .sound-icon {
          transition: all 0.4s ease;
        }
        
        .sound-card-active .sound-icon {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(147, 197, 253, 0.3);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 30px rgba(147, 197, 253, 0.5);
            transform: scale(1.05);
          }
        }
        
        .connect-button {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .connect-button::before {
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
        
        .connect-button:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .connect-button-inactive {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.7);
        }
        
        .connect-button-inactive:hover {
          background: rgba(147, 197, 253, 0.1);
          border-color: rgba(147, 197, 253, 0.3);
          color: rgba(255, 255, 255, 0.9);
          box-shadow: 0 0 20px rgba(147, 197, 253, 0.2);
        }
        
        .connect-button-active {
          background: linear-gradient(135deg, #f8fafc, #e2e8f0);
          color: #0a1929;
          font-weight: 700;
          box-shadow: 
            0 4px 20px rgba(147, 197, 253, 0.4),
            0 0 30px rgba(147, 197, 253, 0.2);
        }
        
        .connect-button-active:hover {
          background: linear-gradient(135deg, #ffffff, #f1f5f9);
          box-shadow: 
            0 6px 30px rgba(147, 197, 253, 0.5),
            0 0 40px rgba(147, 197, 253, 0.3);
          transform: translateY(-2px);
        }
        
        .glow-text {
          text-shadow: 
            0 0 10px rgba(147, 197, 253, 0.3),
            0 0 20px rgba(147, 197, 253, 0.2);
        }
        
        .engine-badge {
          background: rgba(99, 179, 237, 0.1);
          border: 1px solid rgba(99, 179, 237, 0.2);
          padding: 0.375rem 0.75rem;
          border-radius: 0.5rem;
        }
      `}</style>

      <div className="flex items-center justify-between">
         <h2 className="title-font text-2xl font-bold tracking-widest uppercase glow-text">Atmospheric Mixing</h2>
         <div className="engine-badge text-[9px] uppercase tracking-widest text-white/70 flex items-center gap-2 font-bold">
            <Volume2 size={12} className="text-blue-400" />
            Binaural Engine Active
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SOUNDS.map(sound => {
          const isActive = activeSounds[sound.id] !== undefined;
          return (
            <div 
              key={sound.id}
              className={`glass-panel p-8 rounded-3xl flex flex-col items-center gap-6 ${
                isActive ? 'sound-card-active' : 'sound-card-inactive'
              }`}
            >
              <div className={`sound-icon p-4 rounded-full bg-white/10 border border-white/20 ${sound.color} ${isActive ? 'shadow-lg' : ''}`}>
                {sound.icon}
              </div>
              <div className="text-center">
                <h4 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">{sound.name}</h4>
                <p className="text-[9px] text-white/40 uppercase tracking-widest mt-1.5 font-bold">{sound.type}</p>
              </div>
              
              <button 
                onClick={() => toggleSound(sound)}
                className={`w-full py-3 rounded-xl text-[9px] uppercase tracking-[0.2em] font-bold connect-button relative z-10 ${
                  isActive ? 'connect-button-active' : 'connect-button-inactive'
                }`}
              >
                {isActive ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Soundscapes;