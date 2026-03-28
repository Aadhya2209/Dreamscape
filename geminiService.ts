// Custom local analysis service — no external API required

export const summarizeDream = async (content: string): Promise<string> => {
  // Simple rule-based dream summary
  const firstSentence = content.split(/[.!?]/)[0]?.substring(0, 60).trim();
  const prefix = firstSentence
    ? `Your vision of "${firstSentence}" `
    : "This dream ";

  const keywords: Record<string, string> = {
    fly: "suggests a desire for freedom and transcendence.",
    fall: "may reflect feelings of losing control or letting go.",
    water: "symbolizes deep emotions and the flow of your subconscious.",
    chase: "could indicate something you are avoiding in waking life.",
    dark: "hints at the unknown regions of your inner world.",
    light: "represents clarity, hope, and new understanding.",
    run: "may point to a need to escape or pursue something important.",
    lost: "reflects a search for direction and purpose.",
    animal: "connects you to your instincts and primal energy.",
    love: "speaks of deep connection and emotional longing.",
    death: "often symbolizes transformation and new beginnings.",
    mountain: "represents challenges you are ready to conquer.",
    ocean: "reflects the vast depth of your emotional landscape.",
    forest: "suggests exploration of the unconscious mind.",
    storm: "indicates inner turmoil seeking resolution.",
    fire: "symbolizes passion, transformation, or urgency.",
    star: "points to aspirations and cosmic wonder.",
    moon: "connects to intuition, cycles, and hidden truths.",
  };

  const lowerContent = content.toLowerCase();
  let analysis = "reveals a unique landscape of your inner mind.";

  for (const [keyword, meaning] of Object.entries(keywords)) {
    if (lowerContent.includes(keyword)) {
      analysis = meaning;
      break;
    }
  }

  return `${prefix}${analysis}`;
};

export const analyzeDreamDeep = async (content: string): Promise<{ summary: string; scenes: string[] }> => {
  const summary = await summarizeDream(content);

  // Generate simple thematic scenes based on keywords
  const sceneMap: Record<string, string> = {
    fly: "A figure soaring above silver clouds at dusk",
    water: "A still lake reflecting an impossibly large moon",
    forest: "A glowing path winding through an ancient forest",
    mountain: "Snow-capped peaks piercing a violet sky",
    storm: "Lightning dancing across an endless dark plain",
    fire: "Embers floating upward into a field of stars",
    ocean: "Waves of light crashing on a crystal shore",
    star: "A constellation rearranging into a familiar face",
    moon: "A crescent moon cradling a sleeping city",
    dark: "Shadows forming doorways in a vast corridor",
    light: "Golden rays breaking through cathedral clouds",
  };

  const lowerContent = content.toLowerCase();
  const scenes: string[] = [];

  for (const [keyword, scene] of Object.entries(sceneMap)) {
    if (lowerContent.includes(keyword) && scenes.length < 3) {
      scenes.push(scene);
    }
  }

  // Fill remaining scenes with defaults
  const defaultScenes = [
    "A floating island surrounded by aurora borealis",
    "A spiral staircase descending into warm light",
    "A garden of crystalline flowers under twin suns",
  ];
  while (scenes.length < 3) {
    scenes.push(defaultScenes[scenes.length]!);
  }

  return { summary, scenes };
};

export const getSleepCoachAdvice = async (query: string, _history: any[]): Promise<string> => {
  const lowerQuery = query.toLowerCase();

  const responses: { keywords: string[]; response: string }[] = [
    {
      keywords: ["cant sleep", "can't sleep", "insomnia", "awake"],
      response: "Try the 4-7-8 breathing technique: inhale for 4 seconds, hold for 7, exhale for 8. This activates your parasympathetic nervous system and calms the mind for rest.",
    },
    {
      keywords: ["nightmare", "bad dream", "scared", "terror"],
      response: "Nightmares often process unresolved stress. Before bed, try journaling your worries. Remind yourself that you are safe — your mind is simply working through the day's challenges.",
    },
    {
      keywords: ["tired", "exhausted", "fatigue", "sleepy"],
      response: "Persistent fatigue can signal inconsistent sleep timing. Try setting a fixed wake time — even on weekends — for two weeks. Your body's circadian rhythm will thank you.",
    },
    {
      keywords: ["stress", "anxious", "anxiety", "worry"],
      response: "When stress disrupts sleep, a short body-scan meditation can help. Start at your toes and slowly relax each muscle group upward. This grounds you in the present moment.",
    },
    {
      keywords: ["dream", "meaning", "interpret", "symbol"],
      response: "Dreams are your subconscious processing emotions and memories. Keep a dream journal by your bed and write immediately upon waking — the details fade fast but hold deep meaning.",
    },
    {
      keywords: ["schedule", "routine", "habit", "time"],
      response: "A consistent bedtime routine signals your brain that sleep is near. Dim your lights 30 minutes before bed, avoid screens, and do something calming like reading or stretching.",
    },
    {
      keywords: ["nap", "afternoon", "midday"],
      response: "Short naps of 20 minutes can boost alertness without affecting nighttime sleep. Avoid napping after 3 PM, and set an alarm so you don't drift into deep sleep.",
    },
    {
      keywords: ["melatonin", "supplement", "medicine"],
      response: "Melatonin can help reset your sleep clock, especially after travel. Keep doses low (0.5-1mg) and take it 30 minutes before your desired bedtime for best results.",
    },
  ];

  for (const entry of responses) {
    if (entry.keywords.some((kw) => lowerQuery.includes(kw))) {
      return entry.response;
    }
  }

  return "Rest is one of the most powerful things you can do for yourself. Try to keep your sleep space cool, dark, and quiet. If something specific is troubling your rest, tell me more and I'll guide you.";
};
