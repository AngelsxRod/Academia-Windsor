import type { Feature } from "@/lib/plans";
import { cn } from "@/lib/utils";

const accents = [
  "bg-gold-soft text-navy",
  "bg-secondary text-primary",
  "bg-[#f6ddd7] text-coral",
  "bg-[#dff3fb] text-[#06759b]",
];

export function FeatureGrid({
  items,
  columns = 2,
  className,
}: {
  items: Feature[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-5",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "md:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <li
            key={item.title}
            className="group rounded-3xl border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span
              className={cn(
                "grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6",
                accents[i % accents.length]
              )}
            >
              <Icon aria-hidden className="size-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
