import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { CameraAnimationExperiment } from "./CameraAnimationExperiment";

const experiment = getExperiment("03-camera-animation");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <CameraAnimationExperiment />
    </ExperimentShell>
  );
}
