import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { SceneTransitionsExperiment } from "./SceneTransitionsExperiment";

const experiment = getExperiment("06-scene-transitions");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <SceneTransitionsExperiment />
    </ExperimentShell>
  );
}
