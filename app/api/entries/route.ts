import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/serverAuth";
import { FREE_LIMITS } from "@/lib/constants";

const createSchema = z.object({
  date: z.string().optional(), // ISO
  mood: z.number().int().min(1).max(10),
  energy: z.number().int().min(1).max(10),
  wins: z.string().min(1).max(2000),
  friction: z.string().min(1).max(2000),
  intention: z.string().min(1).max(2000),
  tags: z.string().max(200).optional().default(""),
});

export async function GET(req: Request) {
  const me = await requireUser();
  if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const days = Math.min(
    365,
    Math.max(1, Number(url.searchParams.get("days") ?? "30"))
  );

  const since = new Date();
  since.setDate(since.getDate() - days);

  const entries = await prisma.entry.findMany({
    where: { userId: me.user.id, date: { gte: since } },
    orderBy: { date: "desc" },
  });

  return NextResponse.json({
    ok: true,
    entries,
    limits: me.isPremium ? null : FREE_LIMITS,
    isPremium: me.isPremium,
  });
}

export async function POST(req: Request) {
  const me = await requireUser();
  if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid entry payload." },
      { status: 400 }
    );
  }

  if (!me.isPremium) {
    const count = await prisma.entry.count({ where: { userId: me.user.id } });
    if (count >= FREE_LIMITS.maxEntries) {
      return NextResponse.json(
        {
          error: `Free plan limit reached (${FREE_LIMITS.maxEntries} entries). Upgrade to Premium for unlimited history.`,
          code: "FREE_LIMIT_REACHED",
        },
        { status: 402 }
      );
    }
  }

  const date = parsed.data.date ? new Date(parsed.data.date) : new Date();
  const entry = await prisma.entry.create({
    data: {
      userId: me.user.id,
      date,
      mood: parsed.data.mood,
      energy: parsed.data.energy,
      wins: parsed.data.wins,
      friction: parsed.data.friction,
      intention: parsed.data.intention,
      tags: parsed.data.tags ?? "",
    },
  });

  return NextResponse.json({ ok: true, entry });
}

