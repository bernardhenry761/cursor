import Link from "next/link";
import { TopNav } from "@/components/site/TopNav";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-18rem] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-rose-500/25 blur-3xl" />
        <div className="absolute bottom-[-18rem] left-[-18rem] h-[38rem] w-[38rem] rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute bottom-[-18rem] right-[-18rem] h-[38rem] w-[38rem] rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <TopNav />

      <main className="relative mx-auto max-w-6xl px-4">
        <section className="pt-16 md:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-white/70 ring-1 ring-white/10">
              Voice-first matching • blurred photos • fair reveal
            </div>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              Meet people by{" "}
              <span className="bg-gradient-to-r from-rose-400 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                vibe & voice
              </span>
              , not just photos.
            </h1>
            <p className="mt-5 text-pretty text-base leading-relaxed text-white/70 md:text-lg">
              Swipe based on shared interests and a short voice intro. Profile
              photos stay blurred until you both match and exchange{" "}
              <span className="text-white">10 messages</span> (5 each). Less
              bias, better conversations.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/app">
                <Button size="lg">Try the interactive demo</Button>
              </Link>
              <Link href="/app">
                <Button size="lg" variant="secondary">
                  Explore how it works
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
              <Feature
                title="Voice-led cards"
                description="Tap play to hear a short intro. Swipe based on vibe, not visuals."
              />
              <Feature
                title="Interest-first swiping"
                description="Pick what you care about and match with overlap + voice similarity."
              />
              <Feature
                title="Reveal after fairness"
                description="After you both contribute 5 messages, photos unblur automatically."
              />
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-4xl pb-20 md:mt-20">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_30px_120px_rgba(0,0,0,.55)] md:p-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-medium text-white/80">
                  The reveal rule
                </div>
                <div className="mt-2 text-2xl font-semibold tracking-tight">
                  10 messages total, 5 each.
                </div>
                <p className="mt-2 text-white/70">
                  Keeps things mutual. No one unlocks the photo unless both
                  participate.
                </p>
              </div>
              <div className="flex gap-2">
                <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <div className="text-xs text-white/60">You</div>
                  <div className="mt-1 text-2xl font-semibold">5</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <div className="text-xs text-white/60">Them</div>
                  <div className="mt-1 text-2xl font-semibold">5</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
              <p className="text-sm text-white/60">
                This is a polished prototype; auth + real audio uploads can be
                added next.
              </p>
              <Link href="/app">
                <Button variant="secondary">Open the demo →</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Feature({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-white/70">
        {description}
      </div>
    </div>
  );
}

