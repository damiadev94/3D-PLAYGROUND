import { test as base, expect, type ConsoleMessage } from "@playwright/test";

/**
 * Console messages produced by the headless software renderer (SwiftShader),
 * not by application code. Keep this list short and justified.
 */
const IGNORED_CONSOLE_PATTERNS: readonly RegExp[] = [
  /GPU stall due to ReadPixels/i,
  /Automatic fallback to software WebGL has been deprecated/i,
];

interface ErrorCollector {
  /** Uncaught exceptions + console.error messages seen by the page. */
  errors: string[];
}

export const test = base.extend<{ collector: ErrorCollector }>({
  collector: async ({ page }, provide) => {
    const collector: ErrorCollector = { errors: [] };

    page.on("pageerror", (error) => {
      collector.errors.push(`pageerror: ${error.message}`);
    });
    page.on("console", (message: ConsoleMessage) => {
      if (message.type() !== "error") return;
      const text = message.text();
      if (IGNORED_CONSOLE_PATTERNS.some((pattern) => pattern.test(text))) return;
      collector.errors.push(`console.error: ${text}`);
    });

    await provide(collector);
  },
});

export { expect };
