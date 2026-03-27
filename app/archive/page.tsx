import Link from "next/link";
import { getWeeks } from "../../lib/data";

export const dynamic = "force-dynamic";

export default function ArchivePage() {
  const weeks = getWeeks().filter((w) => w.published);

  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: "60px 24px" }}>
      <div style={{ marginBottom: 24 }}>
        <Link href="/" style={{ fontSize: 14, color: "#a78bfa" }}>← Home</Link>
      </div>

      <div style={{ marginBottom: 12, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#a78bfa" }}>
        Torah Wellsprings
      </div>

      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 32 }}>Archive</h1>

      {weeks.length === 0 ? (
        <p style={{ color: "#aaa" }}>No published parshiyos yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {weeks.map((week) => (
            <Link
              key={week.slug}
              href={`/week/${week.slug}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: 8,
                padding: "16px 20px",
                color: "#f0f0f0",
                fontSize: 17,
                fontWeight: 500,
              }}
            >
              <span>{week.parshaName}</span>
              <span style={{ fontSize: 13, color: "#a78bfa" }}>
                {week.entries.length} PDF{week.entries.length !== 1 ? "s" : ""} →
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
} 
