import type { Metadata } from "next";

import { PlanPage } from "@/components/site/plan-page";
import { getPlan } from "@/lib/plans";

const plan = getPlan("clases-corporativas");

export const metadata: Metadata = {
  title: plan.name,
  description: plan.summary,
};

export default function Page() {
  return <PlanPage plan={plan} />;
}
