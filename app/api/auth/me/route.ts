import { NextResponse } from "next/server";
import { requireUser } from "@/lib/serverAuth";

export async function GET() {
  const me = await requireUser();
  if (!me) return NextResponse.json({ ok: false }, { status: 401 });
  return NextResponse.json({
    ok: true,
    user: { email: me.user.email, isPremium: me.isPremium },
  });
}

