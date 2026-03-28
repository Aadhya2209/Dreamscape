import React, { useState } from 'react';
import { Sparkles, Trash2, Search, BookOpen, Clock, Tag as TagIcon, ChevronDown, ChevronUp, CloudMoon } from 'lucide-react';
import { DreamEntry } from '../types';
import { summarizeDream } from '../geminiService';

interface DreamJournalProps {
  dreams: DreamEntry[];
  onAddDream: (dream: DreamEntry) => void;
}

const DreamJournal: React.FC<DreamJournalProps> = ({ dreams, onAddDream }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('PEACEFUL');
  const [analyzing, setAnalyzing] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;

    let summary = '';
    setAnalyzing(true);
    try {
      summary = await summarizeDream(content);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }

    onAddDream({
      id: Math.random().toString(36).substr(2, 9),
      title: title || 'UNTITLED ODYSSEY',
      content,
      mood,
      tags: [],
      summary,
      createdAt: new Date().toISOString()
    });

    setTitle('');
    setContent('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-1000">
      <style>{`
        @keyframes slideInFromBottom {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInFromTop {
          from { opacity: 0; transform: translateY(-16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-in.slide-in-from-bottom-8 {
          animation: slideInFromBottom 1s ease-out;
        }
        
        .animate-in.fade-in.slide-in-from-top-4 {
          animation: slideInFromTop 0.5s ease-out, fadeIn 0.5s ease-out;
        }
        
        .animate-in.fade-in.slide-in-from-top-2 {
          animation: slideInFromTop 0.5s ease-out, fadeIn 0.5s ease-out;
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
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .glass-panel:hover {
          border-color: rgba(147, 197, 253, 0.3);
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.2),
            0 0 50px rgba(99, 179, 237, 0.15);
          transform: translateY(-2px);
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
            0 0 20px rgba(147, 197, 253, 0.4),
            0 0 40px rgba(147, 197, 253, 0.2),
            inset 0 0 20px rgba(147, 197, 253, 0.1);
          border-color: rgba(147, 197, 253, 0.5);
          transform: translateY(-2px);
        }
        
        .glow-text {
          text-shadow: 
            0 0 10px rgba(147, 197, 253, 0.3),
            0 0 20px rgba(147, 197, 253, 0.2);
        }
        
        textarea, input[type="text"] {
          color-scheme: dark;
        }
        
        select {
          color-scheme: dark;
        }
        
        .border-focus:focus {
          border-color: rgba(147, 197, 253, 0.4);
          box-shadow: 0 0 20px rgba(147, 197, 253, 0.1);
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="title-font text-2xl font-bold tracking-widest uppercase flex items-center gap-4 glow-text">
            Subconscious Map
          </h2>
          <p className="text-[9px] uppercase tracking-widest text-white/40 mt-1">Transcribe the visions from the void</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/20 text-white px-6 py-3 rounded-xl text-[10px] tracking-widest uppercase font-bold transition-all flex items-center gap-3 cosmic-button relative z-10"
        >
          {isAdding ? 'Close Portal' : (
            <>
              <Sparkles size={14} className="text-white/70" />
              New Chronicle
            </>
          )}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-10 space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <input 
            placeholder="ODYSSEY TITLE"
            className="w-full bg-transparent title-font text-2xl font-bold outline-none border-b border-white/10 pb-4 border-focus transition-all uppercase tracking-widest placeholder:text-white/20 text-white/90"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <textarea 
            placeholder="Descend into the details of your vision. What constellations did you encounter?"
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[250px] outline-none border-focus transition-all text-sm font-light leading-relaxed tracking-wide placeholder:text-white/30 text-white/80 resize-none"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
          <div className="flex items-center gap-6">
            <span className="text-[9px] text-white/50 font-bold uppercase tracking-widest">Alignment:</span>
            <select 
              className="bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-[9px] uppercase tracking-[0.2em] px-4 py-2 outline-none text-white/70 font-bold transition-all"
              value={mood}
              onChange={e => setMood(e.target.value)}
            >
              <option>PEACEFUL</option>
              <option>ANXIOUS</option>
              <option>LUCID</option>
              <option>BIZARRE</option>
            </select>
          </div>
          <button 
            type="submit" 
            disabled={analyzing || !content}
            className="w-full border border-white/20 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed py-4 rounded-xl font-bold text-[10px] tracking-[0.3em] uppercase flex items-center justify-center gap-4 transition-all cosmic-button relative z-10"
          >
            {analyzing ? (
              <>
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Interpreting Void...
              </>
            ) : 'Archive Odyssey'}
          </button>
        </form>
      )}

      <div className="space-y-6">
        {dreams.length === 0 ? (
          <div className="text-center py-24 glass-panel rounded-3xl border border-dashed border-white/10">
            <CloudMoon size={48} className="mx-auto text-white/10 mb-6" />
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold">The stars are silent today.</p>
          </div>
        ) : (
          dreams.map(dream => (
            <div 
              key={dream.id} 
              className="glass-panel rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500 group"
            >
              <div 
                className="p-8 cursor-pointer flex justify-between items-start"
                onClick={() => setExpandedId(expandedId === dream.id ? null : dream.id)}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <h3 className="title-font font-bold text-base tracking-widest uppercase text-white/90 group-hover:text-white transition-colors">{dream.title}</h3>
                    <span className="bg-white/5 border border-white/10 text-white/50 text-[8px] px-2 py-0.5 rounded-full uppercase font-black tracking-widest">
                      {dream.mood}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[9px] text-white/40 font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <Clock size={10} />
                      {new Date(dream.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/5 transition-all">
                   {expandedId === dream.id ? <ChevronUp size={14} className="text-white/50" /> : <ChevronDown size={14} className="text-white/50" />}
                </div>
              </div>

              {expandedId === dream.id && (
                <div className="px-8 pb-8 space-y-6 animate-in fade-in slide-in-from-top-2 duration-500">
                  <div className="text-white/70 leading-relaxed font-light text-sm italic border-l-2 border-white/20 pl-6 py-1 tracking-wide">
                    "{dream.content}"
                  </div>
                  {dream.summary && (
                    <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-6 relative hover:border-white/20 transition-all">
                      <div className="absolute top-4 right-4 text-white/20"><Sparkles size={12} /></div>
                      <div className="flex items-center gap-2 text-white/50 mb-3">
                        <span className="text-[9px] font-black uppercase tracking-[0.4em]">Oracle Analysis</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed font-light">{dream.summary}</p>
                    </div>
                  )}
                  <div className="flex justify-end pt-4">
                    <button className="text-white/20 hover:text-rose-400 transition-all p-2 rounded-lg hover:bg-white/5">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DreamJournal;