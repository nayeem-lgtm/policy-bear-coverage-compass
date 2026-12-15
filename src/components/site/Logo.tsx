import logo from "@/assets/policybear-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="PolicyBear"
      width={620}
      height={120}
      className={cn("h-6 w-auto sm:h-10", className)}
    />
  );
}
