"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ALL_INTERESTS,
  DEMO_PROFILES,
  type Interest,
  type Profile,
  type VoiceVibe
} from "@/lib/demo-data";
import { SwipeDeck } from "@/components/app/SwipeDeck";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { ChatGate } from "@/components/app/ChatGate";

type MatchState = {
  matchedProfileId: string | null;
  revealed: boolean;
};

const STORAGE_MATCH = "vibematch.demo.match.v1";

export default function AppPage() {
  const [selectedInterests, setSelectedInterests] = useState<Interest[]>([
    "music",
    "food",
    "travel"
  ]);
  const [myVibe, setMyVibe] = useState<VoiceVibe>({
    warmth: 0.75,
    energy: 0.65,
    clarity: 0.75,
    humor: 0.7
  });

  const [match, setMatch] = useState<MatchState>({
    matchedProfileId: null,
    revealed: false
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MATCH);
      if (!raw) return;
      const parsed = JSON.parse(raw) as MatchState;
      setMatch({
        matchedProfileId: parsed.matchedProfileId ?? null,
        revealed: Boolean(parsed.revealed)
      });
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_MATCH, JSON.stringify(match));
  }, [match]);

  const matchedProfile = useMemo<Profile | null>(() => {
    if (!match.matchedProfileId) return null;
    return DEMO_PROFILES.find((p) => p.id === match.matchedProfileId) ?? null;
  }, [match.matchedProfileId]);

  function toggleInterest(i: Interest) {
    setSelectedInterests((cur) => {
      const has = cur.includes(i);
      if (has) return cur.filter((x) => x !== i);
      return [...cur, i].slice(0, 6);
    });
  }

  function onDecision(profile: Profile, decision: "like" | "pass", score: number) {
    if (decision !== "like") return;
    // Demo: create a match if compatibility is strong enough or you really want it.
    // This mirrors the "engaging" feel while still being deterministic.
    const matched = score >= 0.62;
    if (!matched) return;
    if (match.matchedProfileId) return; // keep demo simple: one match at a time
    setMatch({ matchedProfileId: profile.id, revealed: false });
  }

  function reset() {
    localStorage.removeItem(STORAGE_MATCH);
    localStorage.removeItem(chatStorageKey(match.matchedProfileId));
    setMatch({ matchedProfileId: null, revealed: false });
  }

  return (
    <div className="min-h-dvh">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-18rem] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="absolute bottom-[-18rem] right-[-18rem] h-[38rem] w-[38rem] rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm text-white/60">Demo</div>
            <div className="text-xl font-semibold tracking-tight">
              Swipe by interest + voice vibe
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="text-sm text-white/70 hover:text-white">
              ← Back
            </Link>
            <Button variant="secondary" size="sm" onClick={reset}>
              Reset demo
            </Button>
          </div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-sm font-medium">Pick your interests</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {ALL_INTERESTS.map((x) => (
                  <Pill
                    key={x.id}
                    selected={selectedInterests.includes(x.id)}
                    onClick={() => toggleInterest(x.id)}
                    type="button"
                  >
                    {x.label}
                  </Pill>
                ))}
              </div>
              <div className="mt-3 text-xs text-white/60">
                Selected: {selectedInterests.length} (max 6)
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-sm font-medium">Your voice vibe</div>
              <div className="mt-4 grid gap-3">
                <Slider
                  label="Warmth"
                  value={myVibe.warmth}
                  onChange={(v) => setMyVibe((s) => ({ ...s, warmth: v }))}
                />
                <Slider
                  label="Energy"
                  value={myVibe.energy}
                  onChange={(v) => setMyVibe((s) => ({ ...s, energy: v }))}
                />
                <Slider
                  label="Clarity"
                  value={myVibe.clarity}
                  onChange={(v) => setMyVibe((s) => ({ ...s, clarity: v }))}
                />
                <Slider
                  label="Humor"
                  value={myVibe.humor}
                  onChange={(v) => setMyVibe((s) => ({ ...s, humor: v }))}
                />
              </div>
              <div className="mt-3 text-xs text-white/60">
                In the full product, this would be inferred from audio features.
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <SwipeDeck
              profiles={DEMO_PROFILES}
              selectedInterests={selectedInterests}
              myVibe={myVibe}
              revealed={match.revealed}
              onDecision={onDecision}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-sm font-medium">Match status</div>
                <div className="mt-2 text-sm text-white/70">
                  {matchedProfile ? (
                    <>
                      Matched with <span className="text-white">{matchedProfile.displayName}</span>.
                      <div className="mt-2 text-xs text-white/60">
                        Photo is {match.revealed ? "revealed" : "blurred"}.
                      </div>
                    </>
                  ) : (
                    "No match yet — like someone with a strong vibe match."
                  )}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-sm font-medium">Reveal rule</div>
                <div className="mt-2 text-sm text-white/70">
                  Photos stay blurred until <span className="text-white">10 messages</span> are
                  exchanged — <span className="text-white">5 each</span>.
                </div>
              </div>
            </div>

            <ChatGate
              profile={matchedProfile}
              storageKey={chatStorageKey(match.matchedProfileId)}
              onReveal={() => setMatch((m) => ({ ...m, revealed: true }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function chatStorageKey(profileId: string | null) {
  return profileId ? `vibematch.demo.chat.v1.${profileId}` : "vibematch.demo.chat.v1.none";
}

function Slider({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="grid gap-2">
      <div className="flex items-center justify-between text-xs text-white/70">
        <span>{label}</span>
        <span className="tabular-nums">{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full appearance-none rounded-full bg-white/10 outline-none"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,90,95,.8), rgba(168,85,247,.75), rgba(99,102,241,.75))",
          backgroundSize: `${Math.round(value * 100)}% 100%`,
          backgroundRepeat: "no-repeat"
        }}
      />
    </label>
  );
}

