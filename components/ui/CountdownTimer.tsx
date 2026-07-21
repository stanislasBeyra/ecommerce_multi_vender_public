"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function getRemaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    j: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ target, className }: { target: Date | string; className?: string }) {
  const targetMs = typeof target === "string" ? new Date(target).getTime() : target.getTime();
  const [remaining, setRemaining] = useState(() => getRemaining(targetMs));

  useEffect(() => {
    const interval = setInterval(() => setRemaining(getRemaining(targetMs)), 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const units: [string, number][] = [
    ["j", remaining.j],
    ["h", remaining.h],
    ["min", remaining.m],
    ["s", remaining.s],
  ];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {units.map(([unit, val]) => (
        <div key={unit} className="flex flex-col items-center rounded-[4px] border border-line px-2.5 py-1.5">
          <span className="text-sm font-semibold tabular-nums text-fg">{String(val).padStart(2, "0")}</span>
          <span className="text-[10px] text-muted">{unit}</span>
        </div>
      ))}
    </div>
  );
}
