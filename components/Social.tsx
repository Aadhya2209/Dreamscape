import React from 'react';
import { Users, UserPlus, MessageCircle, Trophy, Zap, ShieldCheck } from 'lucide-react';

const FRIENDS = [
  { id: 1, name: 'Luna Stark', streak: 15, level: 8, status: 'Resting', avatar: 'https://picsum.photos/seed/luna/100/100' },
  { id: 2, name: 'Sol Bright', streak: 8, level: 4, status: 'Awake', avatar: 'https://picsum.photos/seed/sol/100/100' },
  { id: 3, name: 'Milo Moon', streak: 22, level: 12, status: 'Dreaming', avatar: 'https://picsum.photos/seed/milo/100/100' },
];

const Social: React.FC = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <style>{`
        @keyframes slideInFromRight {
          from { opacity: 0; transform: translateX(16px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-in.slide-in-from-right-4 {
          animation: slideInFromRight 0.5s ease-out;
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
        
        .friend-card {
          background: linear-gradient(
            135deg,
            rgba(15, 35, 65, 0.4) 0%,
            rgba(10, 25, 47, 0.3) 100%
          );
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }
        
        .friend-card:hover {
          border-color: rgba(147, 197, 253, 0.3);
          background: linear-gradient(
            135deg,
            rgba(15, 35, 65, 0.5) 0%,
            rgba(10, 25, 47, 0.4) 100%
          );
          transform: translateX(4px);
        }
        
        .cosmic-button {
          position: relative;
          overflow: hidden;
          background: rgba(99, 179, 237, 0.1);
          border: 1px solid rgba(99, 179, 237, 0.2);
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
          background: rgba(99, 179, 237, 0.2);
          border-color: rgba(147, 197, 253, 0.4);
          box-shadow: 
            0 0 20px rgba(147, 197, 253, 0.3),
            inset 0 0 20px rgba(147, 197, 253, 0.1);
        }
        
        .glow-text {
          text-shadow: 
            0 0 10px rgba(147, 197, 253, 0.3),
            0 0 20px rgba(147, 197, 253, 0.2);
        }
        
        .avatar-ring {
          border: 2px solid rgba(99, 179, 237, 0.3);
          box-shadow: 0 0 15px rgba(99, 179, 237, 0.2);
          transition: all 0.3s ease;
        }
        
        .friend-card:hover .avatar-ring {
          border-color: rgba(147, 197, 253, 0.5);
          box-shadow: 0 0 20px rgba(147, 197, 253, 0.4);
        }
        
        .status-badge-dreaming {
          background: rgba(99, 179, 237, 0.2);
          border: 1px solid rgba(99, 179, 237, 0.3);
          color: rgba(147, 197, 253, 1);
        }
        
        .status-badge-resting {
          background: rgba(251, 191, 36, 0.15);
          border: 1px solid rgba(251, 191, 36, 0.3);
          color: rgba(251, 191, 36, 1);
        }
        
        .status-badge-awake {
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: rgba(52, 211, 153, 1);
        }
        
        .streak-badge {
          background: rgba(10, 25, 47, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .mission-card {
          background: linear-gradient(
            135deg,
            rgba(99, 179, 237, 0.15) 0%,
            rgba(79, 70, 229, 0.15) 100%
          );
          backdrop-filter: blur(20px);
          border: 1px solid rgba(99, 179, 237, 0.25);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.4),
            0 0 40px rgba(99, 179, 237, 0.15);
        }
        
        .progress-bar-bg {
          background: rgba(10, 25, 47, 0.6);
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .progress-bar-fill {
          background: linear-gradient(
            90deg,
            rgba(99, 179, 237, 0.8),
            rgba(147, 197, 253, 1)
          );
          box-shadow: 0 0 10px rgba(147, 197, 253, 0.5);
        }
        
        .primary-button {
          background: linear-gradient(135deg, #f8fafc, #e2e8f0);
          color: #0a1929;
          font-weight: 700;
          transition: all 0.3s ease;
        }
        
        .primary-button:hover {
          background: linear-gradient(135deg, #ffffff, #f1f5f9);
          box-shadow: 
            0 4px 20px rgba(147, 197, 253, 0.4),
            0 0 30px rgba(147, 197, 253, 0.2);
          transform: translateY(-2px);
        }
        
        .leaderboard-card {
          background: linear-gradient(
            135deg,
            rgba(15, 35, 65, 0.4) 0%,
            rgba(10, 25, 47, 0.3) 100%
          );
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }
        
        .leaderboard-item {
          transition: all 0.2s ease;
        }
        
        .leaderboard-item:hover {
          background: rgba(147, 197, 253, 0.05);
          transform: translateX(4px);
        }
        
        .chat-button {
          transition: all 0.3s ease;
        }
        
        .chat-button:hover {
          color: rgba(147, 197, 253, 1);
          transform: scale(1.1);
        }
      `}</style>

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-2 glow-text title-font tracking-widest uppercase">
          <Users className="text-blue-400" />
          DreamBuddies
        </h2>
        <button className="cosmic-button text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 relative z-10 uppercase tracking-wider">
           <UserPlus size={16} />
           Find Buddies
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 title-font tracking-widest uppercase glow-text">
             <ShieldCheck size={18} className="text-emerald-400" />
             Active Streaks
          </h3>
          <div className="space-y-3">
            {FRIENDS.map(friend => (
              <div key={friend.id} className="friend-card p-4 rounded-2xl flex items-center gap-4">
                <img src={friend.avatar} className="w-12 h-12 rounded-full avatar-ring" alt={friend.name} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white/90 tracking-wide">{friend.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wider ${
                      friend.status === 'Dreaming' ? 'status-badge-dreaming' :
                      friend.status === 'Resting' ? 'status-badge-resting' : 'status-badge-awake'
                    }`}>
                      {friend.status}
                    </span>
                  </div>
                  <div className="text-xs text-white/50 mt-0.5">Lvl {friend.level} Dreamer</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 streak-badge px-3 py-1.5 rounded-lg">
                    <Zap size={14} className="text-amber-400" />
                    <span className="font-bold text-sm text-white/90">{friend.streak}</span>
                  </div>
                  <button className="p-2 text-white/40 hover:text-white chat-button">
                    <MessageCircle size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
           <div className="mission-card p-6 rounded-3xl">
              <div className="flex items-center gap-2 mb-4">
                <Trophy size={20} className="text-amber-400" />
                <h3 className="font-bold text-white/90 tracking-wide uppercase text-sm">Weekly Mission</h3>
              </div>
              <p className="text-sm text-white/70 mb-4 leading-relaxed">Sync 7 nights of sleep with 3 buddies to earn the <span className="text-blue-400 font-bold">Moon Walker</span> badge.</p>
              <div className="space-y-2 mb-6">
                 <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                    <span className="text-white/50">Progress</span>
                    <span className="text-white/80">12 / 21 Nights</span>
                 </div>
                 <div className="w-full progress-bar-bg h-2 rounded-full overflow-hidden">
                    <div className="progress-bar-fill h-full transition-all duration-1000" style={{ width: '57%' }}></div>
                 </div>
              </div>
              <button className="w-full py-3 primary-button rounded-xl text-sm uppercase tracking-wider">
                 Join Active Mission
              </button>
           </div>

           <div className="leaderboard-card p-6 rounded-3xl">
              <h3 className="font-bold mb-4 text-white/90 tracking-wide uppercase text-sm glow-text">Leaderboard</h3>
              <div className="space-y-4">
                 {[
                   { rank: 1, name: 'Alex M.', points: '4.2k' },
                   { rank: 2, name: 'Sarah L.', points: '3.9k' },
                   { rank: 3, name: 'You', points: '1.2k', isMe: true }
                 ].map(user => (
                   <div key={user.rank} className={`flex items-center justify-between leaderboard-item px-2 py-1 rounded-lg ${user.isMe ? 'text-blue-400' : 'text-white/80'}`}>
                      <div className="flex items-center gap-3">
                         <span className="text-xs text-white/40 w-4 font-bold">#{user.rank}</span>
                         <span className="font-semibold text-sm tracking-wide">{user.name}</span>
                      </div>
                      <span className="text-sm font-bold">{user.points}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Social;