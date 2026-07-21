const OPACITIES = [1, 0.75, 0.55, 0.4, 0.28, 0.18];

interface Slice {
  label: string;
  value: number;
  dash: number;
  offset: number;
  opacity: number;
}

export function DonutChart({ data }: { data: { label: string; value: number }[] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  const slices = data.reduce<Slice[]>((acc, d, i) => {
    const previous = acc[acc.length - 1];
    const offset = previous ? previous.offset + previous.dash : 0;
    const dash = (d.value / total) * circumference;
    acc.push({ label: d.label, value: d.value, dash, offset, opacity: OPACITIES[i % OPACITIES.length] });
    return acc;
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <svg viewBox="0 0 160 160" className="size-40 shrink-0 -rotate-90">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="var(--chip)" strokeWidth="20" />
        {slices.map((slice) => (
          <circle
            key={slice.label}
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="var(--fg)"
            strokeOpacity={slice.opacity}
            strokeWidth="20"
            strokeDasharray={`${slice.dash} ${circumference - slice.dash}`}
            strokeDashoffset={-slice.offset}
          />
        ))}
      </svg>
      <ul className="flex flex-col gap-2">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center gap-2 text-sm">
            <span className="size-2.5 rounded-[2px]" style={{ backgroundColor: "var(--fg)", opacity: slice.opacity }} />
            <span className="text-fg">{slice.label}</span>
            <span className="text-muted">{Math.round((slice.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
