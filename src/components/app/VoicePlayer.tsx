"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";

type Props = {
  text: string;
};

export function VoicePlayer({ text }: Props) {
  const canSpeak = useMemo(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    []
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!canSpeak) return;
    const onEnd = () => setSpeaking(false);
    // No direct "end" listener on speechSynthesis; we attach per-utterance.
    return () => {
      void onEnd;
    };
  }, [canSpeak]);

  function speak() {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.02;
    u.pitch = 1.02;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  function stop() {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={speaking ? stop : speak}
        disabled={!canSpeak}
      >
        {speaking ? <Pause size={16} /> : <Play size={16} />}
        {speaking ? "Stop" : "Play voice"}
      </Button>
      <div className="line-clamp-2 text-xs text-white/60">{text}</div>
    </div>
  );
}

