import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" style={{ display: "grid", placeContent: "center", gap: "1rem", minHeight: "100dvh", textAlign: "center" }}>
      <h1>Experiment not found</h1>
      <p>
        <Link href="/" style={{ color: "inherit" }}>
          Back to the index
        </Link>
      </p>
    </main>
  );
}
