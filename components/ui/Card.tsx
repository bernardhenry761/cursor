import type { ComponentProps } from "react";

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`glass rounded-2xl p-5 shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset] ${className}`}
    />
  );
}

export function CardTitle({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return <div {...props} className={`text-sm font-semibold ${className}`} />;
}

export function CardHint({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div {...props} className={`text-xs text-white/60 ${className}`} />
  );
}

