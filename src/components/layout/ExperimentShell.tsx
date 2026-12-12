import Link from "next/link";
import type { ReactNode } from "react";
import { technologyLabels } from "@/data/experiments";
import type { Experiment } from "@/types/experiment";
import { StatusBadge } from "@/components/ui/StatusBadge";
import styles from "./ExperimentShell.module.css";

interface ExperimentShellProps {
  experiment: Experiment;
  children: ReactNode;
}

/**
 * Minimal, neutral chrome shared by all experiments: back navigation and an
 * expandable info panel fed by the registry. It deliberately imposes no visual
 * identity on the scene; the experiment owns everything inside <main>.
 */
export function ExperimentShell({ experiment, children }: ExperimentShellProps) {
  return (
    <>
      <header className={styles.header}>
        <nav aria-label="Playground">
          <Link href="/" className={styles.back}>
            <span aria-hidden="true">←</span> Index
          </Link>
        </nav>
        <details className={styles.info}>
          <summary className={styles.summary}>
            <span className={styles.id}>{experiment.id}</span>
            <h1 className={styles.title}>{experiment.title}</h1>
          </summary>
          <div className={styles.panel}>
            <StatusBadge status={experiment.status} />
            <section>
              <h2 className={styles.heading}>Objective</h2>
              <p>{experiment.objective}</p>
            </section>
            <section>
              <h2 className={styles.heading}>Technical description</h2>
              <p>{experiment.description}</p>
            </section>
            <section>
              <h2 className={styles.heading}>Technologies</h2>
              <p>{experiment.technologies.map((technology) => technologyLabels[technology]).join(" · ")}</p>
            </section>
            <section>
              <h2 className={styles.heading}>Validation criteria</h2>
              <ul className={styles.list}>
                {experiment.validationCriteria.map((criterion) => (
                  <li key={criterion}>{criterion}</li>
                ))}
              </ul>
            </section>
            {experiment.limitations && experiment.limitations.length > 0 ? (
              <section>
                <h2 className={styles.heading}>Known limitations</h2>
                <ul className={styles.list}>
                  {experiment.limitations.map((limitation) => (
                    <li key={limitation}>{limitation}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </details>
      </header>
      <main id="main" data-experiment={experiment.slug}>
        {children}
      </main>
    </>
  );
}
