"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function UpgradePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout(tier: "premium" | "supporter" = "premium") {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ tier }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Checkout failed");

      if (data?.url) {
        window.location.href = data.url;
        return;
      }

      // mock fallback upgraded locally
      router.push("/app?upgraded=1");
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Go Premium</h1>
        <p className="text-white/70">
          Premium is intentionally priced at <strong>$5/month</strong> so more
          people can actually use it.
        </p>
      </div>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">Premium</div>
          <Badge>$5 / month</Badge>
        </div>
        <ul className="space-y-2 text-sm text-white/70">
          <li>• Unlimited entries</li>
          <li>• Advanced analytics + charts</li>
          <li>• Focus Lens recommendations</li>
          <li>• Export (CSV)</li>
        </ul>

        {error ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </div>
        ) : null}

        <Button
          className="w-full"
          disabled={loading}
          onClick={() => startCheckout("premium")}
        >
          {loading ? "Starting checkout…" : "Upgrade for $5/month"}
        </Button>

        <Button
          className="w-full"
          variant="secondary"
          disabled={loading}
          onClick={() => startCheckout("supporter")}
        >
          {loading ? "Starting checkout…" : "Become a Supporter (pay more)"}
        </Button>

        <div className="text-xs text-white/60">
          Running locally without Stripe keys? This will use a safe mock upgrade
          so you can demo Premium instantly.
        </div>
      </Card>
    </div>
  );
}

