"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Profile, Interest, VoiceVibe } from "@/lib/demo-data";
import { overlapScore, vibeSimilarity } from "@/lib/demo-data";
import { clamp, cn } from "@/lib/utils";
import { ProfileCard } from "@/components/app/ProfileCard";

type Decision = "like" | "pass";

type Props = {
  profiles: Profile[];
  selectedInterests: Interest[];
  myVibe: VoiceVibe;
  revealed: boolean;
  onDecision: (profile: Profile, decision: Decision, compatibility: number) => void;
};

export function SwipeDeck({
  profiles,
  selectedInterests,
  myVibe,
  revealed,
  onDecision
}: Props) {
  const [index, setIndex] = useState(0);
  const current = profiles[index];

  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);

  const compatibility = useMemo(() => {
    if (!current) return 0;
    const interest = overlapScore(selectedInterests, current.interests);
    const vibe = vibeSimilarity(myVibe, current.vibe);
    // weighted: interests slightly more important for initial match
    return clamp(interest * 0.55 + vibe * 0.45, 0, 1);
  }, [current, myVibe, selectedInterests]);

  useEffect(() => {
    setDragX(0);
    setDragY(0);
    setDragging(false);
    start.current = null;
  }, [index]);

  function decide(d: Decision) {
    if (!current) return;
    onDecision(current, d, compatibility);
    setIndex((i) => i + 1);
  }

  function onPointerDown(e: React.PointerEvent) {
    if (!current) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging || !start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    setDragX(dx);
    setDragY(dy);
  }

  function onPointerUp() {
    if (!dragging) return;
    setDragging(false);
    const threshold = 120;
    if (dragX > threshold) {
      decide("like");
      return;
    }
    if (dragX < -threshold) {
      decide("pass");
      return;
    }
    // snap back
    setDragX(0);
    setDragY(0);
  }

  if (!current) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
        <div className="text-lg font-semibold">That’s everyone for now.</div>
        <div className="mt-2 text-sm text-white/70">
          Refresh the page to restart the demo.
        </div>
      </div>
    );
  }

  const rotate = clamp(dragX / 18, -12, 12);
  const opacityBadge = clamp(Math.abs(dragX) / 140, 0, 1);

  return (
    <div className="relative">
      <div
        className={cn(
          "absolute left-4 top-4 z-20 rounded-full px-3 py-1 text-xs font-medium ring-1",
          dragX > 0
            ? "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25"
            : "bg-rose-500/15 text-rose-200 ring-rose-500/25"
        )}
        style={{ opacity: dragging ? opacityBadge : 0 }}
      >
        {dragX > 0 ? "LIKE" : "PASS"}
      </div>

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="touch-none"
      >
        <ProfileCard
          profile={current}
          blurred={!revealed}
          compatibility={compatibility}
          onPass={() => decide("pass")}
          onLike={() => decide("like")}
          dragging={dragging}
          draggingStyle={{
            transform: `translate3d(${dragX}px, ${dragY}px, 0) rotate(${rotate}deg)`,
            transition: dragging ? "none" : "transform 220ms ease",
            willChange: "transform"
          }}
        />
      </div>
    </div>
  );
}

