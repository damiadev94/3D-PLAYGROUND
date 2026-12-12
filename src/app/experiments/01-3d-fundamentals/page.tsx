import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { FundamentalsExperiment } from "./FundamentalsExperiment";

const experiment = getExperiment("01-3d-fundamentals");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default function Page() {
  return (
    <ExperimentShell experiment={experiment}>
      <FundamentalsExperiment />
    </ExperimentShell>
  );
}
