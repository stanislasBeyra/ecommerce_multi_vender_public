import { formatFCFA } from "@/lib/utils";

export function BarChart({
  data,
  height = 220,
}: {
  data: { label: string; value: number }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end gap-3" style={{ height }}>
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-[10px] text-muted">{formatFCFA(d.value)}</span>
          <div
            className="w-full rounded-t-[4px] bg-fg transition-all duration-500"
            style={{ height: `${Math.max(4, (d.value / max) * (height - 48))}px` }}
          />
          <span className="text-xs text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
