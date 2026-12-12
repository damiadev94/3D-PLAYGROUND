import { statusLabels } from "@/data/experiments";
import type { ExperimentStatus } from "@/types/experiment";
import styles from "./StatusBadge.module.css";

export function StatusBadge({ status }: { status: ExperimentStatus }) {
  return (
    <span className={styles.badge} data-status={status}>
      <span className={styles.dot} aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}
