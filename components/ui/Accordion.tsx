"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  value: string;
  question: string;
  answer: ReactNode;
}

export function Accordion({ items, className }: { items: AccordionItemData[]; className?: string }) {
  const [openValue, setOpenValue] = useState<string | null>(items[0]?.value ?? null);

  return (
    <div className={cn("flex flex-col divide-y divide-line rounded-[4px] border border-line", className)}>
      {items.map((item) => {
        const isOpen = openValue === item.value;
        return (
          <div key={item.value}>
            <button
              type="button"
              onClick={() => setOpenValue(isOpen ? null : item.value)}
              className="flex w-full items-center justify-between gap-4 p-4 text-left"
            >
              <span className="text-sm font-medium text-fg">{item.question}</span>
              <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
            </button>
            {isOpen && <div className="px-4 pb-4 text-sm text-muted">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
