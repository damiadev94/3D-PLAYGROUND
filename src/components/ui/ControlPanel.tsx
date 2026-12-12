import type { ReactNode } from "react";
import styles from "./controls.module.css";

interface ControlPanelProps {
  /** Accessible name of the panel, e.g. "Lighting controls". */
  label: string;
  children: ReactNode;
  /** Screen corner where the panel floats. */
  placement?: "bottom-left" | "bottom-right" | "top-right";
}

/** HTML control surface floating over a scene. Controls stay outside the canvas. */
export function ControlPanel({ label, children, placement = "bottom-right" }: ControlPanelProps) {
  return (
    <section aria-label={label} className={`${styles.panel} ${styles[placement]}`}>
      {children}
    </section>
  );
}

interface Option<Value extends string> {
  value: Value;
  label: string;
}

interface OptionGroupProps<Value extends string> {
  legend: string;
  options: readonly Option<Value>[];
  value: Value | null;
  onChange: (value: Value) => void;
  disabled?: boolean;
}

/** Segmented set of toggle buttons with aria-pressed state. */
export function OptionGroup<Value extends string>({
  legend,
  options,
  value,
  onChange,
  disabled = false,
}: OptionGroupProps<Value>) {
  return (
    <fieldset className={styles.fieldset} disabled={disabled}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={styles.option}
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

interface RangeControlProps {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

/** Labelled range input with a live value readout. */
export function RangeControl({ id, label, min, max, step, value, onChange, formatValue }: RangeControlProps) {
  return (
    <div className={styles.range}>
      <label htmlFor={id} className={styles.legend}>
        {label}
        <output htmlFor={id} className={styles.output}>
          {formatValue ? formatValue(value) : value}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}
