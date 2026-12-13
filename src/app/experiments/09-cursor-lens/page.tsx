import type { Metadata } from "next";
import { ExperimentShell } from "@/components/layout/ExperimentShell";
import { getExperiment } from "@/data/experiments";
import { CursorLensExperiment } from "./CursorLensExperiment";
import { listLensImages } from "./imageLibrary";

const experiment = getExperiment("09-cursor-lens");

export const metadata: Metadata = { title: experiment.title, description: experiment.summary };

export default async function Page() {
  const images = await listLensImages();
  return (
    <ExperimentShell experiment={experiment}>
      <CursorLensExperiment images={images} />
    </ExperimentShell>
  );
}
