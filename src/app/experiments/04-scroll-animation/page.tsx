import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { ScrollAnimationExperiment } from "./ScrollAnimationExperiment";

const experiment = getExperiment("04-scroll-animation");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <ScrollAnimationExperiment />
    </ExperimentShell>
  );
}
