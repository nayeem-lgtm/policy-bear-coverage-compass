import { cn } from "@/lib/utils";

export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl",
          onDark ? "bg-primary-foreground" : "",
        )}
      >
        <img src="/favicon.png" alt="" width={40} height={40} className={onDark ? "size-8" : "size-10"} />
      </span>
      <span
        className={cn(
          "font-display text-2xl font-bold tracking-tight",
          onDark ? "text-primary-foreground" : "text-primary",
        )}
      >
        Policy<span className="italic">Bear</span>
      </span>
    </span>
  );
}
