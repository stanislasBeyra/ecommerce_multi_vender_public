import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Table({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-[4px] border border-line", className)}>
      <table className="w-full min-w-max border-collapse text-sm">{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-chip text-left text-xs uppercase tracking-wide text-muted">{children}</thead>;
}

export function TableRow({ children, className }: { children: ReactNode; className?: string }) {
  return <tr className={cn("border-t border-line first:border-t-0", className)}>{children}</tr>;
}

export function TableHeadCell({ children, className }: { children: ReactNode; className?: string }) {
  return <th className={cn("px-4 py-3 font-medium", className)}>{children}</th>;
}

export function TableCell({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={cn("px-4 py-3 text-fg", className)}>{children}</td>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody className="hover:[&>tr]:bg-hover">{children}</tbody>;
}
