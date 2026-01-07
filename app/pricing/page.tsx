import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function PricingPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Pricing</h1>
        <p className="text-white/70">
          Start free. Upgrade when you want deeper clarity.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">Free</div>
            <Badge>Great for trying it</Badge>
          </div>
          <div className="text-3xl font-semibold">$0</div>
          <ul className="space-y-2 text-sm text-white/70">
            <li>• Daily check-ins</li>
            <li>• Weekly recap</li>
            <li>• Basic insights (last 7 days)</li>
            <li>• Up to 20 entries</li>
          </ul>
          <ButtonLink href="/signup" variant="secondary" className="w-full">
            Start free
          </ButtonLink>
        </Card>

        <Card className="space-y-4 border-white/25">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">Premium</div>
            <Badge>$5 / month</Badge>
          </div>
          <div className="text-3xl font-semibold">
            $5<span className="text-base font-medium text-white/60">/mo</span>
          </div>
          <ul className="space-y-2 text-sm text-white/70">
            <li>• Unlimited entries</li>
            <li>• Advanced analytics + trend charts</li>
            <li>• “Focus Lens” recommendations</li>
            <li>• Export (CSV)</li>
          </ul>
          <ButtonLink href="/upgrade" variant="primary" className="w-full">
            Upgrade to Premium
          </ButtonLink>
          <div className="text-xs text-white/60">
            Tip: If Premium saves you even 1 hour/month, it pays for itself.
          </div>
        </Card>
      </div>
    </div>
  );
}

