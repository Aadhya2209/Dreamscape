
export interface SleepLog {
  id: string;
  bedtime: string;
  wakeTime: string;
  quality: number; // 1-5
  duration: number; // calculated hours
  date: string;
  efficiency?: number;
}

export interface DreamEntry {
  id: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
  summary?: string;
  theaterScenes?: string[]; // For Dream Theater Mode
  createdAt: string;
}

export interface UserStats {
  points: number;
  level: number;
  xp: number;
  nextLevelXp: number;
  streak: number;
  bestStreak: number;
  class: 'Night Wolf' | 'Star Seer' | 'Deep Diver';
  stamina: number; // HP
  wisdom: number; // Mana
}

export interface SleepDNA {
  chronotype: string;
  recoverySpeed: string;
  sensitivity: {
    caffeine: 'High' | 'Medium' | 'Low';
    light: 'High' | 'Medium' | 'Low';
  };
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  DREAMS = 'dreams',
  SOUNDS = 'sounds',
  BREATHE = 'breathe',
  SOCIAL = 'social',
  RPG = 'rpg',
  COACH = 'coach',
  SETTINGS = 'settings'
}
