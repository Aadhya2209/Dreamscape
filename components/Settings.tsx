import React, { useState, useEffect } from 'react';
import {
  User, Bell, Moon, Palette, Database, Volume2,
  Gamepad2, Info, ChevronRight, Download, Upload,
  Trash2, Mail, Sparkles, Save, Loader, CheckCircle, XCircle
} from 'lucide-react';
import { fetchUserProfile, updateUserProfile } from '../api';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [sleepReminders, setSleepReminders] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [rpgEnabled, setRpgEnabled] = useState(true);
  const [targetSleepHours, setTargetSleepHours] = useState(8);

  // Profile State
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [profileAvatar, setProfileAvatar] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileFetching, setProfileFetching] = useState(true);
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);

  const token = localStorage.getItem('ds_token');

  useEffect(() => {
    if (!token) { setProfileFetching(false); return; }
    fetchUserProfile()
      .then((user) => {
        setProfileName(user.name || '');
        setProfileEmail(user.email || '');
        setProfileAvatar(user.avatar || '');
      })
      .catch(() => {
        const saved = localStorage.getItem('ds_user');
        if (saved) {
          const u = JSON.parse(saved);
          setProfileName(u.name || '');
          setProfileEmail(u.email || '');
        }
      })
      .finally(() => setProfileFetching(false));
  }, []);

  const handleProfileSave = async () => {
    if (!profileName.trim() || !profileEmail.trim()) {
      setProfileMsg({ type: 'error', text: 'Name and email are required' });
      return;
    }
    setProfileLoading(true);
    setProfileMsg(null);
    try {
      const result = await updateUserProfile(profileName.trim(), profileEmail.trim(), profileAvatar || undefined);
      localStorage.setItem('ds_user', JSON.stringify(result.user));
      setProfileMsg({ type: 'success', text: 'Profile updated successfully!' });
      setEditingProfile(false);
    } catch (err: any) {
      setProfileMsg({ type: 'error', text: err.message || 'Failed to update profile' });
    } finally {
      setProfileLoading(false);
      setTimeout(() => setProfileMsg(null), 3000);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in.fade-in { animation: fadeIn 0.7s ease-out; }
        .settings-section {
          background: linear-gradient(135deg, rgba(30, 27, 75, 0.5) 0%, rgba(20, 10, 40, 0.4) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(192, 132, 252, 0.2);
          box-shadow: 0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(192,132,252,0.2), 0 0 40px rgba(139,92,246,0.15);
          transition: all 0.3s ease;
        }
        .settings-section:hover { border-color: rgba(192,132,252,0.3); }
        .setting-item { transition: all 0.2s ease; }
        .setting-item:hover { background: rgba(192,132,252,0.05); transform: translateX(4px); border-radius: 12px; }
        .toggle-switch {
          width: 48px; height: 24px;
          background: rgba(255,255,255,0.1);
          border-radius: 12px; position: relative;
          cursor: pointer; transition: all 0.3s ease;
          border: 1px solid rgba(192,132,252,0.2);
        }
        .toggle-switch.active {
          background: linear-gradient(135deg, rgba(139,92,246,0.8), rgba(168,85,247,0.8));
          border-color: rgba(192,132,252,0.5);
          box-shadow: 0 0 15px rgba(139,92,246,0.4);
        }
        .toggle-knob {
          width: 18px; height: 18px; background: white; border-radius: 50%;
          position: absolute; top: 2px; left: 3px;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .toggle-switch.active .toggle-knob { left: 25px; }
        .danger-button {
          background: linear-gradient(135deg, rgba(239,68,68,0.1), rgba(220,38,38,0.05));
          border: 1px solid rgba(239,68,68,0.3); transition: all 0.3s ease;
        }
        .danger-button:hover {
          background: linear-gradient(135deg, rgba(239,68,68,0.2), rgba(220,38,38,0.1));
          border-color: rgba(239,68,68,0.5); box-shadow: 0 0 20px rgba(239,68,68,0.3);
        }
        .action-button {
          background: linear-gradient(135deg, rgba(192,132,252,0.1), rgba(139,92,246,0.05));
          border: 1px solid rgba(192,132,252,0.3); transition: all 0.3s ease;
        }
        .action-button:hover {
          background: linear-gradient(135deg, rgba(192,132,252,0.2), rgba(139,92,246,0.1));
          border-color: rgba(192,132,252,0.5);
          box-shadow: 0 0 20px rgba(192,132,252,0.3); transform: translateY(-2px);
        }
        .profile-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(192,132,252,0.2);
          transition: all 0.3s ease;
        }
        .profile-input:focus {
          border-color: rgba(192,132,252,0.5);
          background: rgba(192,132,252,0.05);
          outline: none;
          box-shadow: 0 0 15px rgba(192,132,252,0.1);
        }
        .profile-input:disabled {
          opacity: 0.5; cursor: not-allowed;
        }
        .save-btn {
          background: linear-gradient(135deg, rgba(139,92,246,0.4), rgba(168,85,247,0.3));
          border: 1px solid rgba(192,132,252,0.5);
          transition: all 0.3s ease;
        }
        .save-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, rgba(139,92,246,0.6), rgba(168,85,247,0.5));
          box-shadow: 0 0 20px rgba(192,132,252,0.4); transform: translateY(-1px);
        }
        .save-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .range-slider {
          -webkit-appearance: none; width: 100%; height: 4px;
          background: rgba(192,132,252,0.2); border-radius: 2px; outline: none;
        }
        .range-slider::-webkit-slider-thumb {
          -webkit-appearance: none; width: 16px; height: 16px;
          background: linear-gradient(135deg, rgba(192,132,252,1), rgba(168,85,247,1));
          border-radius: 50%; cursor: pointer;
          box-shadow: 0 0 10px rgba(192,132,252,0.5);
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>

      <div>
        <h2 className="title-font text-2xl font-bold tracking-widest uppercase glow-text mb-2">Settings</h2>
        <p className="text-[10px] uppercase tracking-widest text-white/40">Customize your celestial experience</p>
      </div>

      {/* ── Account & Profile ──────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
              <User size={18} className="text-purple-300" />
            </div>
            <div>
              <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Account & Profile</h3>
              <p className="text-[9px] text-white/40 uppercase tracking-wider">Manage your identity</p>
            </div>
          </div>
          {token && !editingProfile && (
            <button onClick={() => setEditingProfile(true)}
              className="text-[9px] font-bold uppercase tracking-widest text-purple-300 hover:text-purple-200 border border-purple-400/30 hover:border-purple-400/60 px-3 py-1.5 rounded-lg transition-all">
              Edit
            </button>
          )}
        </div>

        {!token ? (
          <div className="text-center text-white/30 text-[10px] uppercase tracking-widest py-4">
            Login to manage your profile
          </div>
        ) : profileFetching ? (
          <div className="flex items-center justify-center py-6 gap-3 text-white/30">
            <div className="w-4 h-4 border-2 border-white/20 border-t-purple-400 rounded-full animate-spin" />
            <span className="text-[10px] uppercase tracking-widest">Loading profile...</span>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Avatar Preview */}
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-2xl font-bold text-purple-300 overflow-hidden">
                {profileAvatar
                  ? <img src={profileAvatar} alt="avatar" className="w-full h-full object-cover rounded-full" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  : (profileName ? profileName.slice(0,2).toUpperCase() : 'DS')}
              </div>
              <div>
                <div className="text-sm font-bold text-white/90">{profileName || 'Dreamer'}</div>
                <div className="text-[10px] text-white/40">{profileEmail}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-1 block">Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={e => setProfileName(e.target.value)}
                  disabled={!editingProfile}
                  className="profile-input w-full rounded-xl px-4 py-3 text-xs tracking-wide text-white/80"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-1 block">Email</label>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={e => setProfileEmail(e.target.value)}
                  disabled={!editingProfile}
                  className="profile-input w-full rounded-xl px-4 py-3 text-xs tracking-wide text-white/80"
                  placeholder="your@email.com"
                />
              </div>
              {editingProfile && (
                <div>
                  <label className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-1 block">Avatar URL (optional)</label>
                  <input
                    type="url"
                    value={profileAvatar}
                    onChange={e => setProfileAvatar(e.target.value)}
                    className="profile-input w-full rounded-xl px-4 py-3 text-xs tracking-wide text-white/80"
                    placeholder="https://..."
                  />
                </div>
              )}
            </div>

            {/* Feedback */}
            {profileMsg && (
              <div className={`flex items-center gap-2 text-xs px-4 py-3 rounded-xl border ${
                profileMsg.type === 'success'
                  ? 'bg-emerald-400/10 border-emerald-400/20 text-emerald-400'
                  : 'bg-red-400/10 border-red-400/20 text-red-400'
              }`}>
                {profileMsg.type === 'success'
                  ? <CheckCircle size={14} />
                  : <XCircle size={14} />}
                {profileMsg.text}
              </div>
            )}

            {editingProfile && (
              <div className="flex gap-3">
                <button
                  onClick={handleProfileSave}
                  disabled={profileLoading}
                  className="save-btn flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white flex items-center justify-center gap-2"
                >
                  {profileLoading
                    ? <><div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
                    : <><Save size={13} /> Save Changes</>}
                </button>
                <button
                  onClick={() => { setEditingProfile(false); setProfileMsg(null); }}
                  className="px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white/60 border border-white/10 hover:border-white/20 transition-all"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Notifications ──────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Bell size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Notifications</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">Stay informed</p>
          </div>
        </div>
        <div className="space-y-4">
          <ToggleSetting label="All Notifications" description="Enable push notifications" enabled={notifications} onToggle={() => setNotifications(!notifications)} />
          <ToggleSetting label="Sleep Reminders" description="Bedtime & wake alerts" enabled={sleepReminders} onToggle={() => setSleepReminders(!sleepReminders)} />
        </div>
      </div>

      {/* ── Sleep Goals ────────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Moon size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Sleep Goals</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">Set your targets</p>
          </div>
        </div>
        <div className="setting-item p-4 rounded-xl">
          <div className="flex justify-between items-center mb-3">
            <label className="text-xs font-bold uppercase tracking-widest text-white/80">Target Sleep Hours</label>
            <span className="text-purple-300 font-bold">{targetSleepHours}h</span>
          </div>
          <input type="range" min="4" max="12" value={targetSleepHours}
            onChange={e => setTargetSleepHours(Number(e.target.value))}
            className="range-slider" />
          <div className="flex justify-between mt-1 text-[8px] text-white/30 uppercase tracking-widest">
            <span>4h</span><span>8h</span><span>12h</span>
          </div>
        </div>
      </div>

      {/* ── Display & Theme ────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Palette size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Display & Theme</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">Visual preferences</p>
          </div>
        </div>
        <div className="space-y-3">
          <SettingItem label="Theme Selection" icon={<Palette size={16} />} value="Cosmic Purple" />
          <SettingItem label="Reduce Animations" icon={<Sparkles size={16} />} value="Off" />
        </div>
      </div>

      {/* ── Sound ──────────────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Volume2 size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Sound</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">Audio settings</p>
          </div>
        </div>
        <ToggleSetting label="Sound Effects" description="Enable UI sounds" enabled={soundEnabled} onToggle={() => setSoundEnabled(!soundEnabled)} />
      </div>

      {/* ── Gamification ───────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Gamepad2 size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Gamification</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">RPG features</p>
          </div>
        </div>
        <ToggleSetting label="Enable RPG Mode" description="XP, levels & quests" enabled={rpgEnabled} onToggle={() => setRpgEnabled(!rpgEnabled)} />
      </div>

      {/* ── Data & Privacy ─────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Database size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">Data & Privacy</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">Manage your data</p>
          </div>
        </div>
        <div className="space-y-3">
          <ActionButton label="Export Data" icon={<Download size={16} />} onClick={() => alert('Export coming soon')} />
          <ActionButton label="Import Data" icon={<Upload size={16} />} onClick={() => alert('Import coming soon')} />
          <ActionButton label="Clear All Local Data" icon={<Trash2 size={16} />} onClick={() => { localStorage.clear(); alert('Local data cleared!'); }} danger />
        </div>
      </div>

      {/* ── About ──────────────────────────────────────── */}
      <div className="settings-section rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
            <Info size={18} className="text-purple-300" />
          </div>
          <div>
            <h3 className="title-font text-sm font-bold tracking-widest uppercase text-white/90">About</h3>
            <p className="text-[9px] text-white/40 uppercase tracking-wider">App information</p>
          </div>
        </div>
        <div className="space-y-3">
          <SettingItem label="Version" icon={<Sparkles size={16} />} value="Beta v1.0" />
          <SettingItem label="Help & Support" icon={<Info size={16} />} onClick={() => alert('Support: dreamscape@help.com')} />
        </div>
      </div>
    </div>
  );
};

// ── Sub-components ───────────────────────────────────────────────
const SettingItem: React.FC<{
  label: string; icon: React.ReactNode; value?: string; onClick?: () => void;
}> = ({ label, icon, value, onClick }) => (
  <div className={`setting-item flex items-center justify-between p-4 rounded-xl ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick}>
    <div className="flex items-center gap-3">
      <div className="text-purple-300">{icon}</div>
      <span className="text-xs font-bold uppercase tracking-widest text-white/80">{label}</span>
    </div>
    {value && <span className="text-xs text-white/50">{value}</span>}
    {onClick && <ChevronRight size={16} className="text-white/30" />}
  </div>
);

const ToggleSetting: React.FC<{
  label: string; description: string; enabled: boolean; onToggle: () => void;
}> = ({ label, description, enabled, onToggle }) => (
  <div className="setting-item p-4 rounded-xl flex items-center justify-between">
    <div>
      <div className="text-xs font-bold uppercase tracking-widest text-white/80">{label}</div>
      <div className="text-[9px] text-white/40 uppercase tracking-wider mt-0.5">{description}</div>
    </div>
    <div className={`toggle-switch ${enabled ? 'active' : ''}`} onClick={onToggle}>
      <div className="toggle-knob"></div>
    </div>
  </div>
);

const ActionButton: React.FC<{
  label: string; icon: React.ReactNode; onClick: () => void; danger?: boolean;
}> = ({ label, icon, onClick, danger }) => (
  <button
    className={`w-full ${danger ? 'danger-button' : 'action-button'} p-4 rounded-xl flex items-center justify-between`}
    onClick={onClick}
  >
    <div className="flex items-center gap-3">
      <div className={danger ? 'text-red-400' : 'text-purple-300'}>{icon}</div>
      <span className={`text-xs font-bold uppercase tracking-widest ${danger ? 'text-red-400' : 'text-white/80'}`}>{label}</span>
    </div>
    <ChevronRight size={16} className={danger ? 'text-red-400/50' : 'text-white/30'} />
  </button>
);

export default Settings;