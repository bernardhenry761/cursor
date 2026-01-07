"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardHint, CardTitle } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FREE_LIMITS } from "@/lib/constants";
import { focusLens, type EntryLike } from "@/lib/insights";

type Entry = {
  id: string;
  date: string;
  mood: number;
  energy: number;
  wins: string;
  friction: string;
  intention: string;
  tags: string;
};

export default function AppPage() {
  const [me, setMe] = useState<{ email: string; isPremium: boolean } | null>(
    null
  );
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [mood, setMood] = useState(7);
  const [energy, setEnergy] = useState(6);
  const [wins, setWins] = useState("");
  const [friction, setFriction] = useState("");
  const [intention, setIntention] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const meRes = await fetch("/api/auth/me");
        const meJson = await meRes.json();
        if (!meRes.ok) throw new Error("Unauthorized");
        if (!cancelled) setMe(meJson.user);

        const days = meJson.user?.isPremium ? 60 : FREE_LIMITS.analyticsDays;
        const entriesRes = await fetch(`/api/entries?days=${days}`);
        const entriesJson = await entriesRes.json();
        if (!entriesRes.ok) throw new Error(entriesJson?.error ?? "Load failed");
        if (!cancelled) setEntries(entriesJson.entries ?? []);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Failed to load");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const chartData = useMemo(() => {
    const list = [...entries]
      .slice()
      .reverse()
      .map((e) => ({
        day: new Date(e.date).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
        mood: e.mood,
        energy: e.energy,
      }));
    return list;
  }, [entries]);

  const lens = useMemo(() => {
    const asLike: EntryLike[] = entries.map((e) => ({
      ...e,
      date: e.date,
    }));
    return focusLens(asLike);
  }, [entries]);

  async function saveEntry() {
    setSaveError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/entries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mood,
          energy,
          wins,
          friction,
          intention,
          tags,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Save failed");

      // reload latest (keeps server as source of truth)
      const days = me?.isPremium ? 60 : FREE_LIMITS.analyticsDays;
      const entriesRes = await fetch(`/api/entries?days=${days}`);
      const entriesJson = await entriesRes.json();
      if (!entriesRes.ok) throw new Error(entriesJson?.error ?? "Reload failed");
      setEntries(entriesJson.entries ?? []);

      setWins("");
      setFriction("");
      setIntention("");
      setTags("");
    } catch (e: any) {
      setSaveError(e?.message ?? "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="text-sm text-white/70">Loading your vault…</div>;
  }

  if (error) {
    return (
      <Card className="space-y-3">
        <CardTitle>Couldn’t load</CardTitle>
        <CardHint>{error}</CardHint>
        <div className="flex gap-2">
          <ButtonLink href="/login" variant="primary">
            Log in
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back home
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Your dashboard
          </h1>
          <div className="text-sm text-white/70">
            Signed in as <span className="text-white">{me?.email}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {me?.isPremium ? (
            <ButtonLink href="/api/export/csv" variant="secondary">
              Export CSV
            </ButtonLink>
          ) : (
            <ButtonLink href="/upgrade" variant="primary">
              Upgrade ($5/mo)
            </ButtonLink>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-3">
          <CardTitle>Today’s check-in</CardTitle>
          <CardHint>2 minutes. Be honest, not impressive.</CardHint>

          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1">
              <div className="text-xs text-white/70">Mood: {mood}/10</div>
              <Input
                type="range"
                min={1}
                max={10}
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
              />
            </label>
            <label className="space-y-1">
              <div className="text-xs text-white/70">Energy: {energy}/10</div>
              <Input
                type="range"
                min={1}
                max={10}
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
              />
            </label>
          </div>

          <label className="space-y-1">
            <div className="text-xs text-white/70">Wins</div>
            <Textarea
              value={wins}
              onChange={(e) => setWins(e.target.value)}
              rows={3}
              placeholder="What went well today?"
            />
          </label>
          <label className="space-y-1">
            <div className="text-xs text-white/70">Friction</div>
            <Textarea
              value={friction}
              onChange={(e) => setFriction(e.target.value)}
              rows={3}
              placeholder="What made things harder than they needed to be?"
            />
          </label>
          <label className="space-y-1">
            <div className="text-xs text-white/70">Intention (tomorrow)</div>
            <Textarea
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              rows={2}
              placeholder="One priority + one supporting action."
            />
          </label>
          <label className="space-y-1">
            <div className="text-xs text-white/70">Tags (optional)</div>
            <Input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="deep-work, health, admin"
            />
          </label>

          {saveError ? (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {saveError}{" "}
              {String(saveError).includes("Upgrade") ? (
                <Link className="underline" href="/upgrade">
                  Upgrade
                </Link>
              ) : null}
            </div>
          ) : null}

          <Button
            onClick={saveEntry}
            disabled={
              saving || !wins.trim() || !friction.trim() || !intention.trim()
            }
            className="w-full"
          >
            {saving ? "Saving…" : "Save check-in"}
          </Button>
        </Card>

        <Card className="space-y-3">
          <CardTitle>Trends</CardTitle>
          <CardHint>
            {me?.isPremium
              ? "Last 60 days."
              : `Free plan shows last ${FREE_LIMITS.analyticsDays} days.`}
          </CardHint>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" />
                <YAxis
                  domain={[1, 10]}
                  stroke="rgba(255,255,255,0.5)"
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10, 14, 30, 0.9)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 12,
                    color: "white",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="mood"
                  stroke="rgba(99, 102, 241, 1)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="energy"
                  stroke="rgba(16, 185, 129, 1)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/5 p-3">
            <div className="text-xs text-white/60">
              Focus Lens {me?.isPremium ? "" : "(Premium preview)"}
            </div>
            <div
              className={`mt-1 space-y-2 text-sm ${
                me?.isPremium ? "" : "blur-[2px] select-none"
              }`}
            >
              <div className="font-medium">{lens.headline}</div>
              <div className="text-white/80">{lens.payoff}</div>
              <div className="text-white/80">
                <span className="text-white">Experiment:</span> {lens.experiment}
              </div>
            </div>

            {!me?.isPremium ? (
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="text-xs text-white/60">
                  Unlock recommendations based on 14–60 days of your data.
                </div>
                <ButtonLink href="/upgrade" variant="primary">
                  Upgrade
                </ButtonLink>
              </div>
            ) : null}
          </div>
        </Card>
      </div>

      <Card className="space-y-3">
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1">
            <CardTitle>Recent entries</CardTitle>
            <CardHint>
              {me?.isPremium
                ? "Your history is unlimited."
                : `Free history is limited to ${FREE_LIMITS.maxEntries} entries.`}
            </CardHint>
          </div>
          {!me?.isPremium ? (
            <ButtonLink href="/upgrade" variant="secondary">
              Go Premium
            </ButtonLink>
          ) : null}
        </div>

        {entries.length === 0 ? (
          <div className="text-sm text-white/70">
            No entries yet — save your first check-in above.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {entries.slice(0, 8).map((e) => (
              <div
                key={e.id}
                className="rounded-2xl border border-white/15 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">
                    {new Date(e.date).toLocaleDateString(undefined, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <div className="text-xs text-white/60">
                    mood {e.mood}/10 · energy {e.energy}/10
                  </div>
                </div>
                <div className="mt-2 space-y-2 text-sm text-white/80">
                  <div>
                    <span className="text-white/60">Wins:</span> {e.wins}
                  </div>
                  <div>
                    <span className="text-white/60">Friction:</span>{" "}
                    {e.friction}
                  </div>
                  <div>
                    <span className="text-white/60">Intention:</span>{" "}
                    {e.intention}
                  </div>
                  {e.tags ? (
                    <div className="text-xs text-white/60">tags: {e.tags}</div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

