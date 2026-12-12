import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { CinematicStorytellingExperiment } from "./CinematicStorytellingExperiment";

const experiment = getExperiment("08-cinematic-storytelling");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <CinematicStorytellingExperiment />
    </ExperimentShell>
  );
}
