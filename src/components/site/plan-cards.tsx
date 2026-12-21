import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { plans } from "@/lib/plans";

export function PlanCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {plans.map((plan) => (
        <li key={plan.slug}>
          <Link
            href={plan.href}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:ring-[3px] focus-visible:ring-ring/60"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={plan.image}
                alt={plan.imageAlt}
                placeholder="blur"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded-full bg-paper/95 px-3 py-1 text-xs font-bold text-navy shadow">
                {plan.idealFor}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <Heading className="text-2xl font-semibold">{plan.name}</Heading>
              <p className="mt-2 line-clamp-4 flex-1 text-muted-foreground">{plan.summary}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary">
                Conoce más
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
