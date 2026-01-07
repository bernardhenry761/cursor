"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

type Me = {
  ok: boolean;
  user?: { email: string; isPremium: boolean };
};

export function SiteNav() {
  const [me, setMe] = useState<Me | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data: Me) => {
        if (!cancelled) setMe(data);
      })
      .catch(() => {
        if (!cancelled) setMe({ ok: false });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const isAuthed = Boolean(me?.ok && me.user);
  const isPremium = Boolean(me?.user?.isPremium);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-white text-black">
            <span className="text-sm font-black">FV</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">FocusVault</div>
            <div className="text-xs text-white/60">clarity that compounds</div>
          </div>
          {isPremium ? <Badge className="ml-2">Premium</Badge> : null}
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/pricing"
            className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
          >
            Pricing
          </Link>
          <Link
            href="/app"
            className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
          >
            App
          </Link>

          {isAuthed ? (
            <>
              {!isPremium ? (
                <ButtonLink href="/upgrade" variant="primary">
                  Upgrade
                </ButtonLink>
              ) : (
                <ButtonLink href="/app" variant="secondary">
                  Dashboard
                </ButtonLink>
              )}
              <ButtonLink href="/logout" variant="ghost">
                Log out
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="secondary">
                Log in
              </ButtonLink>
              <ButtonLink href="/signup" variant="primary">
                Start free
              </ButtonLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

