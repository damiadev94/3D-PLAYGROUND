/**
 * Lifecycle of an experiment.
 * - planned: registered, no implementation yet.
 * - in-development: a working implementation exists but has not passed
 *   the evaluation standard (docs/evaluations/evaluation-standard.md).
 * - validated: evaluated with a report in docs/evaluations/reports/.
 */
export type ExperimentStatus = "planned" | "in-development" | "validated";

export type Technology =
  | "three"
  | "react-three-fiber"
  | "drei"
  | "gsap"
  | "scrolltrigger"
  | "glsl";

export interface Experiment {
  /** Stable unique identifier, e.g. "EXP-001". Never reused. */
  id: `EXP-${string}`;
  /** URL segment under /experiments. Must match the route folder name. */
  slug: string;
  title: string;
  /** One sentence for the index card. */
  summary: string;
  objective: string;
  /** Technical description of what the experiment studies. */
  description: string;
  technologies: readonly Technology[];
  /** Key implementation points of the current version. */
  implementation: readonly string[];
  expectedResult: string;
  /** Checklist used during evaluation. */
  validationCriteria: readonly string[];
  status: ExperimentStatus;
  /** Accent used only by the index preview tile. Experiments own their own visuals. */
  accent: string;
  /** Path (repo-relative) of the latest evaluation report, once one exists. */
  reportPath?: string;
  /** Known limitations of the current implementation. */
  limitations?: readonly string[];
}
