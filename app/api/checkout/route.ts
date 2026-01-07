import { NextResponse } from "next/server";
import Stripe from "stripe";
import { requireUser } from "@/lib/serverAuth";
import { prisma } from "@/lib/db";
import { z } from "zod";

function addMonths(d: Date, months: number) {
  const copy = new Date(d);
  copy.setMonth(copy.getMonth() + months);
  return copy;
}

const bodySchema = z
  .object({
    tier: z.enum(["premium", "supporter"]).optional().default("premium"),
  })
  .optional();

export async function POST(req: Request) {
  const me = await requireUser();
  if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => undefined);
  const parsed = bodySchema.safeParse(body);
  const tier = parsed.success ? parsed.data?.tier ?? "premium" : "premium";

  const appUrl = process.env.APP_URL ?? "http://localhost:3000";
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const premiumPriceId = process.env.STRIPE_PRICE_ID;
  const supporterPriceId = process.env.STRIPE_SUPPORTER_PRICE_ID;
  const priceId = tier === "supporter" ? supporterPriceId : premiumPriceId;

  if (stripeKey && tier === "supporter" && premiumPriceId && !supporterPriceId) {
    return NextResponse.json(
      { error: "Supporter tier is not configured on this server." },
      { status: 400 }
    );
  }

  // Safe mock fallback (works without Stripe keys)
  if (!stripeKey || !priceId) {
    await prisma.subscription.upsert({
      where: { userId: me.user.id },
      create: {
        userId: me.user.id,
        status: "PREMIUM",
        currentPeriodEnd: addMonths(new Date(), 1),
      },
      update: {
        status: "PREMIUM",
        currentPeriodEnd: addMonths(new Date(), 1),
      },
    });

    return NextResponse.json({
      ok: true,
      mock: true,
      message:
        "Stripe not configured; applied a mock Premium upgrade for local demo.",
    });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: "2024-06-20" });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/app?upgraded=1`,
    cancel_url: `${appUrl}/upgrade?canceled=1`,
    customer_email: me.user.email,
    metadata: {
      userId: me.user.id,
      tier,
    },
  });

  return NextResponse.json({ ok: true, url: session.url });
}

