import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, User } from 'lucide-react';
import { getSleepCoachAdvice } from '../geminiService';

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Welcome back, Dreamer. The cosmos is vast and your rest is sacred. How can I guide you tonight?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const advice = await getSleepCoachAdvice(userMsg, messages);
      setMessages(prev => [...prev, { role: 'bot', text: advice || "The stars are quiet. Please try again." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Connection to the Oracle failed." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto h-[600px] flex flex-col glass-panel rounded-3xl overflow-hidden shadow-2xl">
      <style>{`
        @keyframes slideInFromBottom {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-in.slide-in-from-bottom-2 {
          animation: slideInFromBottom 0.4s ease-out;
        }
        
        .glass-panel {
          background: linear-gradient(
            135deg,
            rgba(30, 27, 75, 0.5) 0%,
            rgba(20, 10, 40, 0.4) 100%
          );
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(192, 132, 252, 0.2);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.6),
            inset 0 1px 0 rgba(192, 132, 252, 0.2),
            0 0 40px rgba(139, 92, 246, 0.15);
        }
        
        .message-bubble-user {
          background: linear-gradient(
            135deg,
            rgba(192, 132, 252, 0.15) 0%,
            rgba(168, 85, 247, 0.1) 100%
          );
          border: 1px solid rgba(192, 132, 252, 0.25);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }
        
        .message-bubble-bot {
          background: linear-gradient(
            135deg,
            rgba(30, 27, 75, 0.6) 0%,
            rgba(20, 10, 40, 0.5) 100%
          );
          backdrop-filter: blur(20px);
          border: 1px solid rgba(192, 132, 252, 0.2);
          box-shadow: 
            0 4px 16px rgba(0, 0, 0, 0.4),
            0 0 20px rgba(139, 92, 246, 0.1);
        }
        
        .avatar-user {
          background: linear-gradient(
            135deg,
            rgba(192, 132, 252, 0.2) 0%,
            rgba(168, 85, 247, 0.15) 100%
          );
          border: 1px solid rgba(192, 132, 252, 0.3);
          box-shadow: 0 0 15px rgba(192, 132, 252, 0.2);
        }
        
        .avatar-bot {
          background: linear-gradient(
            135deg,
            rgba(99, 102, 241, 0.3) 0%,
            rgba(139, 92, 246, 0.2) 100%
          );
          border: 1px solid rgba(139, 92, 246, 0.4);
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
        }
        
        .header-bar {
          background: linear-gradient(
            135deg,
            rgba(30, 27, 75, 0.3) 0%,
            rgba(20, 10, 40, 0.2) 100%
          );
          backdrop-filter: blur(12px);
        }
        
        .input-container {
          background: linear-gradient(
            135deg,
            rgba(30, 27, 75, 0.2) 0%,
            rgba(20, 10, 40, 0.1) 100%
          );
          backdrop-filter: blur(12px);
        }
        
        .cosmic-input {
          background: rgba(192, 132, 252, 0.05);
          border: 1px solid rgba(192, 132, 252, 0.2);
          color: rgba(255, 255, 255, 0.9);
          transition: all 0.3s ease;
        }
        
        .cosmic-input:focus {
          background: rgba(192, 132, 252, 0.08);
          border-color: rgba(192, 132, 252, 0.4);
          box-shadow: 
            0 0 20px rgba(139, 92, 246, 0.2),
            inset 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        
        .cosmic-input::placeholder {
          color: rgba(192, 132, 252, 0.3);
        }
        
        .send-button {
          background: linear-gradient(
            135deg,
            rgba(139, 92, 246, 0.9) 0%,
            rgba(124, 58, 237, 0.9) 100%
          );
          transition: all 0.3s ease;
          box-shadow: 
            0 4px 15px rgba(139, 92, 246, 0.4),
            0 0 20px rgba(139, 92, 246, 0.2);
        }
        
        .send-button:hover {
          background: linear-gradient(
            135deg,
            rgba(139, 92, 246, 1) 0%,
            rgba(124, 58, 237, 1) 100%
          );
          box-shadow: 
            0 6px 20px rgba(139, 92, 246, 0.6),
            0 0 30px rgba(139, 92, 246, 0.3);
          transform: translateY(-2px);
        }
        
        .send-button:active {
          transform: translateY(0);
        }
        
        .loading-dot {
          animation: bounce 1.4s ease-in-out infinite;
        }
        
        .loading-dot:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        .loading-dot:nth-child(3) {
          animation-delay: 0.4s;
        }
        
        @keyframes bounce {
          0%, 80%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          40% {
            transform: translateY(-8px);
            opacity: 1;
          }
        }
        
        .glow-text {
          text-shadow: 
            0 0 10px rgba(192, 132, 252, 0.5),
            0 0 20px rgba(168, 85, 247, 0.3);
        }
        
        .oracle-icon {
          background: linear-gradient(
            135deg,
            rgba(192, 132, 252, 0.2) 0%,
            rgba(139, 92, 246, 0.15) 100%
          );
          border: 1px solid rgba(192, 132, 252, 0.3);
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
        }
        
        /* Custom scrollbar for messages */
        .messages-container::-webkit-scrollbar {
          width: 6px;
        }
        
        .messages-container::-webkit-scrollbar-track {
          background: rgba(20, 10, 40, 0.3);
          border-radius: 10px;
        }
        
        .messages-container::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(139, 92, 246, 0.7), rgba(168, 85, 247, 0.7));
          border-radius: 10px;
        }
        
        .messages-container::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(139, 92, 246, 0.9), rgba(168, 85, 247, 0.9));
        }
      `}</style>

      <div className="p-6 border-b border-white/10 flex items-center gap-4 header-bar">
        <div className="oracle-icon w-10 h-10 rounded-full flex items-center justify-center">
          <Bot size={20} className="text-purple-400" />
        </div>
        <div>
          <h3 className="title-font text-sm font-bold tracking-widest uppercase glow-text">Celestial Oracle</h3>
          <p className="text-[9px] uppercase tracking-widest text-white/40">Science-backed AI Wisdom</p>
        </div>
      </div>

      <div className="messages-container flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
            <div className={`max-w-[80%] flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'avatar-user' : 'avatar-bot'}`}>
                {m.role === 'user' ? <User size={14} className="text-purple-300" /> : <Sparkles size={14} className="text-purple-400" />}
              </div>
              <div className={`p-4 rounded-2xl text-xs leading-relaxed tracking-wide ${m.role === 'user' ? 'message-bubble-user rounded-tr-none' : 'message-bubble-bot rounded-tl-none text-white/90'}`}>
                {m.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
           <div className="flex justify-start animate-in slide-in-from-bottom-2">
             <div className="message-bubble-bot p-4 rounded-2xl flex gap-2">
                <div className="loading-dot w-2 h-2 bg-purple-400 rounded-full"></div>
                <div className="loading-dot w-2 h-2 bg-purple-400 rounded-full"></div>
                <div className="loading-dot w-2 h-2 bg-purple-400 rounded-full"></div>
             </div>
           </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-6 border-t border-white/10 input-container">
        <div className="relative flex items-center">
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            placeholder="Whisper your concerns..."
            className="cosmic-input w-full rounded-2xl py-4 px-6 pr-16 outline-none text-xs tracking-wide"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="send-button absolute right-3 p-2 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;