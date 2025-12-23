import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function TopNav() {
  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-black/30 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          VibeMatch
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/app"
            className="hidden text-sm text-white/70 hover:text-white md:inline"
          >
            Try the demo
          </Link>
          <Link href="/app">
            <Button size="sm">Get started</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

