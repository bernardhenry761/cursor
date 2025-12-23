"use client";

import type { Profile } from "@/lib/demo-data";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn, sleep } from "@/lib/utils";

type Msg = { id: string; from: "me" | "them"; text: string };

type Props = {
  profile: Profile | null;
  onReveal: () => void;
  storageKey: string;
};

const cannedReplies = [
  "Okay wait that’s actually adorable.",
  "Tell me more 👀",
  "I’m into that. What’s your ideal weekend?",
  "Hot take: that’s a green flag.",
  "Voice notes are elite. Agreed?",
  "What’s your most replayed song right now?"
];

export function ChatGate({ profile, onReveal, storageKey }: Props) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [meCount, setMeCount] = useState(0);
  const [themCount, setThemCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const nextId = useRef(1);

  // Load persisted chat state.
  useEffect(() => {
    if (!profile) return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        messages: Msg[];
        meCount: number;
        themCount: number;
        revealed: boolean;
      };
      setMessages(parsed.messages ?? []);
      setMeCount(parsed.meCount ?? 0);
      setThemCount(parsed.themCount ?? 0);
      setRevealed(Boolean(parsed.revealed));
      nextId.current =
        1 +
        (parsed.messages?.reduce((m, x) => {
          const n = Number(x.id.split("-")[1] ?? 0);
          return Number.isFinite(n) ? Math.max(m, n) : m;
        }, 0) ?? 0);
    } catch {
      // ignore
    }
  }, [profile, storageKey]);

  // Persist chat state.
  useEffect(() => {
    if (!profile) return;
    localStorage.setItem(
      storageKey,
      JSON.stringify({ messages, meCount, themCount, revealed })
    );
  }, [messages, meCount, themCount, profile, revealed, storageKey]);

  const totalNeeded = 10;
  const perSideNeeded = 5;

  const progress = useMemo(() => {
    const total = meCount + themCount;
    return {
      meCount,
      themCount,
      total,
      metPerSide: meCount >= perSideNeeded && themCount >= perSideNeeded,
      metTotal: total >= totalNeeded
    };
  }, [meCount, themCount]);

  useEffect(() => {
    if (revealed) return;
    if (progress.meCount >= perSideNeeded && progress.themCount >= perSideNeeded) {
      setRevealed(true);
      onReveal();
    }
  }, [onReveal, progress.meCount, progress.themCount, revealed]);

  async function send() {
    const text = draft.trim();
    if (!profile || !text) return;
    if (meCount >= perSideNeeded) return;
    setDraft("");

    const id = `m-${nextId.current++}`;
    setMessages((m) => [...m, { id, from: "me", text }]);
    setMeCount((c) => c + 1);

    // Simulate reply (as long as they still have messages left).
    if (themCount >= perSideNeeded) return;
    await sleep(650);
    const replyText =
      cannedReplies[(messages.length + themCount) % cannedReplies.length]!;
    const rid = `m-${nextId.current++}`;
    setMessages((m) => [...m, { id: rid, from: "them", text: replyText }]);
    setThemCount((c) => c + 1);
  }

  if (!profile) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="text-sm text-white/70">
          Match with someone to start chatting.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_30px_120px_rgba(0,0,0,.45)]">
      <div className="flex items-center justify-between border-b border-white/10 p-4">
        <div>
          <div className="text-sm font-medium tracking-tight">
            Chat (demo) with {profile.displayName}
          </div>
          <div className="mt-1 text-xs text-white/60">
            Reveal after 5 messages each.
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-right">
          <div className="text-[10px] uppercase tracking-wider text-white/60">
            Progress
          </div>
          <div className="text-sm font-semibold">
            {meCount}/{perSideNeeded} • {themCount}/{perSideNeeded}
          </div>
        </div>
      </div>

      <div className="h-[340px] overflow-auto p-4">
        {messages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 p-4 text-sm text-white/60">
            Say hi. Each side gets 5 messages before the photo reveals.
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2 text-sm",
                  m.from === "me"
                    ? "self-end bg-white text-black"
                    : "self-start bg-white/10 text-white ring-1 ring-white/10"
                )}
              >
                {m.text}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-white/10 p-4">
        {revealed ? (
          <div className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100 ring-1 ring-emerald-500/15">
            Reveal unlocked. Photo is no longer blurred.
          </div>
        ) : (
          <div className="mb-3 text-xs text-white/60">
            {meCount >= perSideNeeded
              ? "You’ve used your 5 messages."
              : "You can send " + (perSideNeeded - meCount) + " more message(s)."}
          </div>
        )}

        <div className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message…"
            className="h-11 w-full rounded-2xl border border-white/10 bg-black/30 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/20"
            onKeyDown={(e) => {
              if (e.key === "Enter") void send();
            }}
            disabled={revealed ? false : meCount >= perSideNeeded}
          />
          <Button
            type="button"
            onClick={() => void send()}
            disabled={!draft.trim() || (!revealed && meCount >= perSideNeeded)}
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

