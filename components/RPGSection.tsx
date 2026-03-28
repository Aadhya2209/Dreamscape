import React from 'react';
import { Sword, Shield, Zap, Sparkles, Trophy, Heart, Plus } from 'lucide-react';
import { UserStats } from '../types';

interface RPGProps {
  stats: UserStats;
}

const RPGSection: React.FC<RPGProps> = ({ stats }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-in.fade-in {
          animation: fadeIn 0.7s ease-out;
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
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .glass-panel:hover {
          border-color: rgba(147, 197, 253, 0.3);
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.2),
            0 0 50px rgba(99, 179, 237, 0.15);
          transform: translateY(-2px);
        }
        
        .character-card-gradient {
          background: linear-gradient(
            to bottom,
            rgba(99, 179, 237, 0.1) 0%,
            transparent 100%
          );
        }
        
        .level-orb {
          background: linear-gradient(
            135deg,
            rgba(99, 179, 237, 0.8) 0%,
            rgba(59, 130, 246, 0.9) 100%
          );
          box-shadow: 
            0 0 30px rgba(99, 179, 237, 0.4),
            inset 0 2px 10px rgba(255, 255, 255, 0.2);
          animation: orb-pulse 3s ease-in-out infinite;
        }
        
        @keyframes orb-pulse {
          0%, 100% {
            box-shadow: 
              0 0 30px rgba(99, 179, 237, 0.4),
              inset 0 2px 10px rgba(255, 255, 255, 0.2);
          }
          50% {
            box-shadow: 
              0 0 40px rgba(99, 179, 237, 0.6),
              inset 0 2px 10px rgba(255, 255, 255, 0.3);
          }
        }
        
        .stat-bar-container {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 9999px;
          overflow: hidden;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .xp-bar {
          background: linear-gradient(
            90deg,
            rgba(99, 179, 237, 0.8),
            rgba(147, 197, 253, 1)
          );
          box-shadow: 0 0 10px rgba(147, 197, 253, 0.5);
        }
        
        .quest-card:hover {
          transform: translateY(-2px);
        }
        
        .item-slot {
          transition: all 0.3s ease;
        }
        
        .item-slot:hover {
          background: rgba(147, 197, 253, 0.1);
          border-color: rgba(147, 197, 253, 0.4);
          box-shadow: 0 0 20px rgba(147, 197, 253, 0.2);
          transform: translateY(-2px);
        }
        
        .item-tooltip {
          background: linear-gradient(
            135deg,
            rgba(10, 25, 47, 0.95) 0%,
            rgba(15, 35, 65, 0.95) 100%
          );
          backdrop-filter: blur(12px);
          border: 1px solid rgba(147, 197, 253, 0.2);
          box-shadow: 
            0 4px 20px rgba(0, 0, 0, 0.8),
            0 0 20px rgba(147, 197, 253, 0.1);
        }
        
        .glow-text {
          text-shadow: 
            0 0 10px rgba(147, 197, 253, 0.3),
            0 0 20px rgba(147, 197, 253, 0.2);
        }
        
        .trophy-badge {
          background: linear-gradient(135deg, #f59e0b, #f97316);
          box-shadow: 0 0 15px rgba(245, 158, 11, 0.5);
        }
        
        .progress-bar-rose {
          background: linear-gradient(90deg, #f43f5e, #fb7185);
          box-shadow: 0 0 10px rgba(244, 63, 94, 0.4);
        }
        
        .progress-bar-blue {
          background: linear-gradient(90deg, #3b82f6, #60a5fa);
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
        }
        
        .reward-badge {
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
        }
      `}</style>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Character Card */}
        <div className="w-full md:w-80 glass-panel rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 character-card-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="w-32 h-32 rounded-full border-2 border-white/20 group-hover:border-white/40 p-2 mb-6 relative transition-all">
            <div className="w-full h-full rounded-full level-orb flex items-center justify-center text-4xl font-bold text-white">
              {stats.level}
            </div>
            <div className="absolute -bottom-2 right-0 trophy-badge text-white p-1.5 rounded-full">
               <Trophy size={14} />
            </div>
          </div>

          <h3 className="title-font text-xl font-bold tracking-widest uppercase mb-1 glow-text">{stats.class}</h3>
          <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-6">Master of the REM Realm</p>
          
          <div className="w-full space-y-4 relative z-10">
            <StatBar label="Vitality" value={stats.stamina} color="progress-bar-rose" icon={<Heart size={10} />} />
            <StatBar label="Aether" value={stats.wisdom} color="progress-bar-blue" icon={<Zap size={10} />} />
            <div className="pt-4 border-t border-white/10 w-full">
               <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold mb-1.5">
                  <span className="text-white/50">XP to Level {stats.level + 1}</span>
                  <span className="text-white/80">{stats.xp} / {stats.nextLevelXp}</span>
               </div>
               <div className="stat-bar-container w-full h-1.5">
                  <div className="xp-bar h-full transition-all duration-1000" style={{ width: `${(stats.xp/stats.nextLevelXp)*100}%` }}></div>
               </div>
            </div>
          </div>
        </div>

        {/* Quests & Inventory */}
        <div className="flex-1 space-y-6">
           <h3 className="title-font text-lg font-bold tracking-widest uppercase glow-text">Active Quests</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <QuestItem title="Star Gazer" desc="Log 3 dreams in a row" reward="200 XP" progress={66} />
              <QuestItem title="Void Walker" desc="Achieve 90%+ sleep quality" reward="Legendary Shield" progress={0} />
              <QuestItem title="Oxygen Flow" desc="Complete 5 breathing sessions" reward="50 XP" progress={40} />
              <QuestItem title="Consistency" desc="Keep a 7-day streak" reward="Rank Up" progress={stats.streak / 7 * 100} />
           </div>

           <h3 className="title-font text-lg font-bold tracking-widest uppercase pt-4 glow-text">Inventory</h3>
           <div className="flex gap-4">
              <ItemSlot icon={<Sword size={20} />} name="Dream Blade" rarity="Common" />
              <ItemSlot icon={<Shield size={20} />} name="Aether Shield" rarity="Rare" />
              <div className="w-16 h-16 rounded-2xl border border-dashed border-white/10 flex items-center justify-center text-white/20 hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer">
                 <Plus size={20} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const StatBar: React.FC<{ label: string; value: number; color: string; icon: React.ReactNode }> = ({ label, value, color, icon }) => (
  <div className="w-full">
    <div className="flex justify-between items-center mb-1 text-[9px] uppercase tracking-widest font-black">
      <div className="flex items-center gap-1.5 text-white/70">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-white/90">{value}%</span>
    </div>
    <div className="stat-bar-container w-full h-1">
      <div className={`${color} h-full transition-all duration-1000`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const QuestItem: React.FC<{ title: string; desc: string; reward: string; progress: number }> = ({ title, desc, reward, progress }) => (
  <div className="glass-panel quest-card p-5 rounded-2xl transition-all group">
     <div className="flex justify-between items-start mb-3">
        <div>
           <h4 className="text-xs font-bold tracking-widest uppercase text-white/90 group-hover:text-white transition-colors">{title}</h4>
           <p className="text-[10px] text-white/50 mt-1">{desc}</p>
        </div>
        <span className="text-[8px] reward-badge px-2 py-1 rounded text-amber-400 font-bold uppercase tracking-wider">{reward}</span>
     </div>
     <div className="stat-bar-container w-full h-1">
        <div className="bg-gradient-to-r from-white/40 to-white/60 h-full transition-all duration-1000 shadow-[0_0_10px_rgba(255,255,255,0.2)]" style={{ width: `${progress}%` }}></div>
     </div>
  </div>
);

const ItemSlot: React.FC<{ icon: React.ReactNode; name: string; rarity: string }> = ({ icon, name, rarity }) => (
  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 item-slot flex items-center justify-center relative group cursor-pointer">
     <div className="text-white/50 group-hover:text-white transition-colors">{icon}</div>
     <div className="item-tooltip absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg text-[8px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest font-bold text-white/90">
        {name} <span className="text-white/50">({rarity})</span>
     </div>
  </div>
);

export default RPGSection;