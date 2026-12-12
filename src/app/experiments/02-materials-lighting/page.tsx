import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { MaterialsLightingExperiment } from "./MaterialsLightingExperiment";

const experiment = getExperiment("02-materials-lighting");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <MaterialsLightingExperiment />
    </ExperimentShell>
  );
}
