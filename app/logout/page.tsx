"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/logout", { method: "POST" })
      .catch(() => {})
      .finally(() => {
        router.push("/");
        router.refresh();
      });
  }, [router]);

  return (
    <div className="text-sm text-white/70">
      Logging you out…
    </div>
  );
}

