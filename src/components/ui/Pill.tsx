import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

export function Pill({ className, selected, ...props }: Props) {
  return (
    <button
      className={cn(
        "h-9 rounded-full px-4 text-sm transition ring-1",
        selected
          ? "bg-white text-black ring-white/30"
          : "bg-white/5 text-white ring-white/12 hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}

