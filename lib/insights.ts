const STOP = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "but",
  "to",
  "of",
  "in",
  "on",
  "for",
  "with",
  "at",
  "by",
  "from",
  "as",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "it",
  "that",
  "this",
  "i",
  "you",
  "we",
  "they",
  "my",
  "your",
  "our",
  "their",
  "me",
  "us",
  "not",
  "so",
  "too",
  "very",
  "just",
  "really",
  "today",
  "tomorrow",
  "yesterday",
]);

export type EntryLike = {
  date: string | Date;
  mood: number;
  energy: number;
  wins: string;
  friction: string;
  intention: string;
  tags: string;
};

function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3 && !STOP.has(t));
}

export function topKeywords(entries: EntryLike[], field: keyof Pick<EntryLike, "wins" | "friction" | "intention">, topN = 6) {
  const counts = new Map<string, number>();
  for (const e of entries) {
    for (const w of tokenize(e[field] ?? "")) {
      counts.set(w, (counts.get(w) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word, count]) => ({ word, count }));
}

export function focusLens(entries: EntryLike[]) {
  if (entries.length < 5) {
    return {
      headline: "Add a few more days to unlock stronger patterns.",
      experiment:
        "Try a 2-minute check-in for 5 days straight. Patterns appear quickly.",
    };
  }

  const last = [...entries].slice(0, 14);
  const friction = topKeywords(last, "friction", 8);
  const wins = topKeywords(last, "wins", 8);

  const topFriction = friction[0]?.word;
  const topWin = wins[0]?.word;

  // A tiny “pattern” heuristic: if energy swings a lot, recommend protecting mornings.
  const energies = last.map((e) => e.energy);
  const mean = energies.reduce((a, b) => a + b, 0) / energies.length;
  const variance =
    energies.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / energies.length;
  const volatility = Math.sqrt(variance);

  const experiment =
    volatility >= 2
      ? "Tomorrow: protect your first 60 minutes. 1 priority, phone away, start ugly."
      : "Tomorrow: write a 3-line morning plan (1 priority + 2 supports) before you open email.";

  const headline = topFriction
    ? `Your biggest friction signal lately: “${topFriction}”.`
    : "You’re building momentum — keep the loop tight.";

  const payoff = topWin
    ? `Your wins often include “${topWin}”. Do more of that, on purpose.`
    : "Wins are trending up — make tomorrow slightly easier than today.";

  return { headline, payoff, experiment };
}

