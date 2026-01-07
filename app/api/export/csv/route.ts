import { NextResponse } from "next/server";
import { requireUser } from "@/lib/serverAuth";
import { prisma } from "@/lib/db";

function escapeCsv(v: unknown) {
  const s = String(v ?? "");
  if (/[,"\n]/.test(s)) return `"${s.replaceAll('"', '""')}"`;
  return s;
}

export async function GET() {
  const me = await requireUser();
  if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!me.isPremium) {
    return NextResponse.json(
      { error: "Export is a Premium feature." },
      { status: 403 }
    );
  }

  const entries = await prisma.entry.findMany({
    where: { userId: me.user.id },
    orderBy: { date: "desc" },
  });

  const header = [
    "date",
    "mood",
    "energy",
    "wins",
    "friction",
    "intention",
    "tags",
  ];
  const rows = entries.map((e) => [
    e.date.toISOString(),
    e.mood,
    e.energy,
    e.wins,
    e.friction,
    e.intention,
    e.tags,
  ]);

  const csv =
    header.join(",") +
    "\n" +
    rows.map((r) => r.map(escapeCsv).join(",")).join("\n") +
    "\n";

  return new NextResponse(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="focusvault-export.csv"',
    },
  });
}

