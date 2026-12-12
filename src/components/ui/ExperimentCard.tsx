import Link from "next/link";
import type { CSSProperties } from "react";
import { experimentRoute, technologyLabels } from "@/data/experiments";
import type { Experiment } from "@/types/experiment";
import { StatusBadge } from "./StatusBadge";
import styles from "./ExperimentCard.module.css";

export function ExperimentCard({ experiment }: { experiment: Experiment }) {
  const number = experiment.id.replace("EXP-", "");
  const previewStyle = { "--accent": experiment.accent } as CSSProperties;

  return (
    <li className={styles.card} data-testid="experiment-card" data-status={experiment.status}>
      <div className={styles.preview} style={previewStyle} aria-hidden="true">
        <span className={styles.previewNumber}>{number}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.id}>{experiment.id}</span>
          <StatusBadge status={experiment.status} />
        </div>
        <h2 className={styles.title}>
          <Link href={experimentRoute(experiment.slug)} className={styles.link}>
            {experiment.title}
          </Link>
        </h2>
        <p className={styles.summary}>{experiment.summary}</p>
        <ul className={styles.tags} aria-label="Technologies">
          {experiment.technologies.map((technology) => (
            <li key={technology} className={styles.tag}>
              {technologyLabels[technology]}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
