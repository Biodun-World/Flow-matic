import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "coral" | "muted";
  className?: string;
}

export default function Badge({ children, variant = "primary", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest",
        {
          "bg-primary/15 text-primary border border-primary/30": variant === "primary",
          "bg-coral/15 text-coral border border-coral/30": variant === "coral",
          "bg-white/5 text-muted border border-white/10": variant === "muted",
        },
        className
      )}
    >
      {children}
    </span>
  );
}