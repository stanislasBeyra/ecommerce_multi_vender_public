import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

interface PlaceholderImageProps {
  seed: string;
  icon?: LucideIcon;
  className?: string;
  label?: string;
}

export function PlaceholderImage({ seed, icon: Icon = ImageIcon, className, label }: PlaceholderImageProps) {
  const h = hashSeed(seed);
  const angle = 30 + (h % 60);
  const spacing = 14 + (h % 10);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[4px] border border-line bg-chip",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(${angle}deg, var(--fg) 0, var(--fg) 1px, transparent 1px, transparent ${spacing}px)`,
        }}
      />
      <Icon className="relative size-6 text-faint md:size-8" strokeWidth={1.5} />
      {label && (
        <span className="absolute bottom-2 left-2 right-2 truncate text-center text-[10px] font-medium text-muted">
          {label}
        </span>
      )}
    </div>
  );
}
