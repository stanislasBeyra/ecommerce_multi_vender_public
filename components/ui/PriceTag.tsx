import { formatFCFA, cn } from "@/lib/utils";

export function PriceTag({
  price,
  originalPrice,
  size = "md",
  className,
}: {
  price: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "text-sm", md: "text-lg", lg: "text-2xl" };
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className={cn("font-semibold text-fg", sizes[size])}>{formatFCFA(price)}</span>
      {originalPrice && originalPrice > price && (
        <span className="text-sm text-faint line-through">{formatFCFA(originalPrice)}</span>
      )}
    </div>
  );
}
