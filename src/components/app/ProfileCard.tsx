"use client";

import Image from "next/image";
import { Heart, X } from "lucide-react";
import type { Profile } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import { VoicePlayer } from "@/components/app/VoicePlayer";
import { Button } from "@/components/ui/Button";

type Props = {
  profile: Profile;
  blurred: boolean;
  compatibility: number; // 0..1
  onPass: () => void;
  onLike: () => void;
  draggingStyle?: React.CSSProperties;
  dragging?: boolean;
};

export function ProfileCard({
  profile,
  blurred,
  compatibility,
  onLike,
  onPass,
  draggingStyle,
  dragging
}: Props) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_30px_120px_rgba(0,0,0,.6)]",
        "select-none"
      )}
      style={draggingStyle}
      aria-label={`Profile ${profile.displayName}`}
    >
      <div className="relative aspect-[3/4] w-full">
        <Image
          src={profile.imageUrl}
          alt="Profile photo"
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className={cn(
            "object-cover",
            blurred ? "blur-2xl scale-110 saturate-150" : "blur-0 scale-100"
          )}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/70" />

        {blurred ? (
          <div className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs text-white/80 ring-1 ring-white/10">
            Photo hidden until 10 messages (5 each)
          </div>
        ) : (
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs text-black">
            Revealed
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="text-xl font-semibold tracking-tight">
                {profile.displayName}{" "}
                <span className="text-white/70">{profile.age}</span>
              </div>
              <div className="mt-1 text-sm text-white/70">
                {profile.city} • {profile.pronouns}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-right">
              <div className="text-[10px] uppercase tracking-wider text-white/60">
                Vibe match
              </div>
              <div className="text-sm font-semibold">
                {Math.round(compatibility * 100)}%
              </div>
            </div>
          </div>

          <p className="mt-3 line-clamp-2 text-sm text-white/75">
            {profile.bio}
          </p>

          <div className="mt-4">
            <VoicePlayer text={profile.voicePrompt} />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <Button
              type="button"
              variant="secondary"
              onClick={onPass}
              aria-label="Pass"
              className="w-[48%]"
            >
              <X size={18} />
              Pass
            </Button>
            <Button
              type="button"
              onClick={onLike}
              aria-label="Like"
              className="w-[48%]"
            >
              <Heart size={18} />
              Like
            </Button>
          </div>
          <div className="mt-3 text-center text-xs text-white/50">
            {dragging ? "Release to decide" : "Or drag left / right to swipe"}
          </div>
        </div>
      </div>
    </div>
  );
}

