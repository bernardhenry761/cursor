import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <Badge>Freemium</Badge>
            <Badge>Premium $5/mo</Badge>
            <Badge>Built for momentum</Badge>
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            The simplest daily check-in that actually changes your week.
          </h1>
          <p className="text-pretty text-base text-white/70 md:text-lg">
            FocusVault turns tiny reflections into clear priorities. Free gets you
            started. Premium unlocks the “Focus Lens” — deeper analytics and
            recommendations that make you feel in control.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/signup" variant="primary">
              Start free
            </ButtonLink>
            <ButtonLink href="/pricing" variant="secondary">
              See pricing
            </ButtonLink>
            <ButtonLink href="/app" variant="ghost">
              Open app
            </ButtonLink>
          </div>
          <div className="text-xs text-white/60">
            No “busywork”. 2 minutes a day. Your patterns show up fast.
          </div>
        </div>

        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-emerald-500/10 to-pink-500/10" />
          <div className="relative space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Today’s Check-in</div>
              <Badge>Preview</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="text-xs text-white/60">Mood</div>
                <div className="mt-1 text-2xl font-semibold">7/10</div>
                <div className="mt-1 text-xs text-white/60">
                  calm, focused
                </div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="text-xs text-white/60">Energy</div>
                <div className="mt-1 text-2xl font-semibold">6/10</div>
                <div className="mt-1 text-xs text-white/60">
                  steady, improving
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-3">
              <div className="text-xs text-white/60">Focus Lens (Premium)</div>
              <div className="mt-1 text-sm">
                “Your best days follow a short morning plan. Try: 1 priority + 2
                supports before noon.”
              </div>
              <div className="mt-2 text-xs text-white/60">
                Based on your last 14 days.
              </div>
            </div>
            <div className="grid gap-2 text-xs text-white/70">
              <div>• friction clusters: “context switching”</div>
              <div>• wins correlate with: “deep work blocks”</div>
              <div>• recommended: 1 protected hour tomorrow</div>
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <div className="text-sm font-semibold">Designed for follow-through</div>
          <p className="mt-2 text-sm text-white/70">
            The app doesn’t just track. It suggests one small experiment for
            tomorrow, based on your own patterns.
          </p>
        </Card>
        <Card>
          <div className="text-sm font-semibold">Premium that feels obvious</div>
          <p className="mt-2 text-sm text-white/70">
            Free is useful. Premium is addictive: unlimited history, deeper
            analytics, and export.
          </p>
        </Card>
        <Card>
          <div className="text-sm font-semibold">Privacy-minded by default</div>
          <p className="mt-2 text-sm text-white/70">
            Your data stays in your DB. No third-party analytics required to run
            or demo.
          </p>
        </Card>
      </section>
    </div>
  );
}

