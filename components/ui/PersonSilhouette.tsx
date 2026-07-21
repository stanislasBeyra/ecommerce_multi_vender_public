import { cn } from "@/lib/utils";

export function PersonSilhouette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      className={cn("text-fg", className)}
      aria-hidden="true"
    >
      <circle cx="100" cy="60" r="42" fill="currentColor" opacity="0.92" />
      <path
        d="M20 236c0-52 36-94 80-94s80 42 80 94"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M60 44c8 18 30 26 52 20"
        stroke="var(--bg)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}
