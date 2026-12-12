import { ExperimentCard } from "@/components/ui/ExperimentCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { experiments } from "@/data/experiments";
import type { ExperimentStatus } from "@/types/experiment";
import styles from "./page.module.css";

const statusOrder: readonly ExperimentStatus[] = ["planned", "in-development", "validated"];

export default function IndexPage() {
  const counts = statusOrder.map((status) => ({
    status,
    count: experiments.filter((experiment) => experiment.status === status).length,
  }));

  return (
    <main id="main" className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Lab · {experiments.length} experiments</p>
        <h1 className={styles.title}>3D Experience Playground</h1>
        <p className={styles.lead}>
          An isolated laboratory to build, compare and validate techniques for 3D web experiences: rendering,
          materials, camera, motion, scroll and shaders. Each experiment is self-contained and owns its visual
          language.
        </p>
        <dl className={styles.legend} aria-label="Experiments by status">
          {counts.map(({ status, count }) => (
            <div key={status} className={styles.legendItem}>
              <dt>
                <StatusBadge status={status} />
              </dt>
              <dd className={styles.legendCount}>{count}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section aria-labelledby="experiments-heading">
        <h2 id="experiments-heading" className={styles.sectionTitle}>
          Experiments
        </h2>
        <ol className={styles.grid}>
          {experiments.map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </ol>
      </section>

      <footer className={styles.footer}>
        <p>
          Registry: <code>src/data/experiments.ts</code> · Standards: <code>docs/</code> · Add <code>?stats</code> to
          any experiment URL to show the FPS panel.
        </p>
      </footer>
    </main>
  );
}
