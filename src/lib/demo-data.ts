export type Interest =
  | "music"
  | "fitness"
  | "food"
  | "travel"
  | "gaming"
  | "books"
  | "movies"
  | "art"
  | "nature"
  | "tech";

export type VoiceVibe = {
  warmth: number; // 0-1
  energy: number; // 0-1
  clarity: number; // 0-1
  humor: number; // 0-1
};

export type Profile = {
  id: string;
  displayName: string;
  age: number;
  city: string;
  pronouns: string;
  bio: string;
  interests: Interest[];
  voicePrompt: string; // used for demo voice playback (speech synthesis)
  vibe: VoiceVibe;
  // Unsplash images are used for demo only; in real app this is user-uploaded.
  imageUrl: string;
};

export const ALL_INTERESTS: Array<{ id: Interest; label: string }> = [
  { id: "music", label: "Music" },
  { id: "fitness", label: "Fitness" },
  { id: "food", label: "Food" },
  { id: "travel", label: "Travel" },
  { id: "gaming", label: "Gaming" },
  { id: "books", label: "Books" },
  { id: "movies", label: "Movies" },
  { id: "art", label: "Art" },
  { id: "nature", label: "Nature" },
  { id: "tech", label: "Tech" }
];

export const DEMO_PROFILES: Profile[] = [
  {
    id: "p1",
    displayName: "A",
    age: 26,
    city: "Brooklyn",
    pronouns: "she/her",
    bio: "Low-key adventures, high-key laughter. Voice notes > texting.",
    interests: ["music", "food", "travel", "art"],
    voicePrompt:
      "Hey—tell me your most controversial food take. Mine? Pineapple is welcome.",
    vibe: { warmth: 0.9, energy: 0.7, clarity: 0.8, humor: 0.8 },
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "p2",
    displayName: "B",
    age: 29,
    city: "Austin",
    pronouns: "he/him",
    bio: "Gym, coffee, and a soft spot for rom-coms.",
    interests: ["fitness", "movies", "food", "nature"],
    voicePrompt:
      "Two truths and a lie: I can cook, I love sunrise hikes, I hate tacos. Guess.",
    vibe: { warmth: 0.7, energy: 0.8, clarity: 0.7, humor: 0.6 },
    imageUrl:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "p3",
    displayName: "C",
    age: 24,
    city: "Chicago",
    pronouns: "they/them",
    bio: "Bookstore dates and voice-note debates about movies.",
    interests: ["books", "movies", "music", "tech"],
    voicePrompt:
      "Pick a movie and I’ll argue the opposite—politely. What are we debating today?",
    vibe: { warmth: 0.8, energy: 0.5, clarity: 0.9, humor: 0.7 },
    imageUrl:
      "https://images.unsplash.com/photo-1524503033411-f7a2fe8c7f8d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "p4",
    displayName: "D",
    age: 31,
    city: "Seattle",
    pronouns: "she/her",
    bio: "Nature nerd. I’ll send you bird facts and playlists.",
    interests: ["nature", "travel", "music", "fitness"],
    voicePrompt:
      "If we matched, what’s our first low-pressure hang: walk, coffee, or museum?",
    vibe: { warmth: 0.85, energy: 0.6, clarity: 0.85, humor: 0.65 },
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80"
  }
];

export function overlapScore<T>(a: T[], b: T[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const s = new Set(a);
  const common = b.filter((x) => s.has(x)).length;
  const denom = new Set([...a, ...b]).size;
  return denom === 0 ? 0 : common / denom;
}

export function vibeSimilarity(a: VoiceVibe, b: VoiceVibe): number {
  const keys: Array<keyof VoiceVibe> = ["warmth", "energy", "clarity", "humor"];
  const dist = Math.sqrt(
    keys.reduce((acc, k) => acc + (a[k] - b[k]) ** 2, 0)
  ); // max sqrt(4)=2
  return 1 - dist / 2;
}

