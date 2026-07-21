"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
}

export function Tabs({
  items,
  defaultValue,
  className,
}: {
  items: TabItem[];
  defaultValue?: string;
  className?: string;
}) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.value);

  return (
    <div className={className}>
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-line">
        {items.map((item) => (
          <button
            key={item.value}
            role="tab"
            aria-selected={active === item.value}
            onClick={() => setActive(item.value)}
            className={cn(
              "relative shrink-0 px-4 py-3 text-sm font-medium transition-colors",
              active === item.value ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            {item.label}
            {active === item.value && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-fg" />}
          </button>
        ))}
      </div>
      <div className="py-4">{items.find((i) => i.value === active)?.content}</div>
    </div>
  );
}
