import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { ParticlesShadersExperiment } from "./ParticlesShadersExperiment";

const experiment = getExperiment("05-particles-shaders");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <ParticlesShadersExperiment />
    </ExperimentShell>
  );
}
