import Link from "next/link";
import { getWeeks } from "../../../lib/data";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WeekPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const weeks = getWeeks();
  const week = weeks.find((w) => w.slug === slug && w.published);

  if (!week) return notFound(); 

  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: "60px 24px" }}>
      {/* Top nav */}
      <div style={{ display: "flex", gap: 20, marginBottom: 32 }}>
        <Link href="/" style={{ fontSize: 14, color: "#a78bfa" }}>← Home</Link>
        <Link href="/archive" style={{ fontSize: 14, color: "#a78bfa" }}>Archive</Link>
      </div>

      {/* Brand + title */}
      <div style={{ marginBottom: 12, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#a78bfa" }}>
        Torah Wellsprings
      </div>
      <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 40 }}>{week.parshaName}</h1>

      {/* PDF list */}
      {week.entries.length === 0 ? (
        <div
          style={{
            background: "#1a1a1a",
            border: "1px solid #2a2a2a",
            borderRadius: 10,
            padding: "32px 24px",
            textAlign: "center",
            color: "#aaa",
            fontSize: 15,
          }}
        >
          No PDFs available yet. Check back soon.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {week.entries.map((entry) => (
            <div
              key={entry.id}
              style={{
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: 10,
                padding: "20px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div>
                <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{entry.title}</p>
                <p style={{ fontSize: 12, color: "#666" }}>
                  {new Date(entry.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div style={{ display: "flex", gap: 16, flexShrink: 0 }}>
                <a
                  href={entry.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 14, color: "#a78bfa" }}
                >
                  View →
                </a>
                <a
                  href={entry.pdfUrl}
                  download
                  style={{ fontSize: 14, color: "#aaa" }}
                >
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
} 
