import type { Metadata } from "next";

import { CtaBand } from "@/components/site/cta-band";
import { PlanCards } from "@/components/site/plan-cards";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Planes",
  description:
    "Clases privadas, corporativas y grupales en línea. Elige el plan de idiomas que mejor se adapta a ti.",
};

export default function PlansPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24">
        <SectionHeading
          as="h1"
          eyebrow="Planes"
          title={
            <>
              Elige <span className="underline-gold">cómo</span> quieres aprender
            </>
          }
          text="Cada plan se adapta a tu nivel y a tus objetivos. Si no sabes cuál te conviene, escríbenos y te ayudamos a elegir."
        />
        <div className="mt-14">
          <PlanCards headingLevel="h2" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
