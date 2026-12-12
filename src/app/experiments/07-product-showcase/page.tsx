import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { ProductShowcaseExperiment } from "./ProductShowcaseExperiment";

const experiment = getExperiment("07-product-showcase");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <ProductShowcaseExperiment />
    </ExperimentShell>
  );
}
