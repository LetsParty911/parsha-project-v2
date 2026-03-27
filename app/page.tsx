import Link from "next/link";
import { getWeeks } from "../lib/data";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const weeks = getWeeks();
  const publishedWeeks = weeks.filter((w) => w.published);
  const latestWeek = publishedWeeks[publishedWeeks.length - 1] ?? null;

  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: "80px 24px" }}>
      {/* Brand */}
      <div
        style={{
          marginBottom: 12,
          fontSize: 13,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: "#a78bfa",
        }}
      >
        Torah Wellsprings
      </div>

      <h1
        style={{
          fontSize: 44,
          fontWeight: 700,
          marginBottom: 16,
          lineHeight: 1.2,
        }}
      >
        Parsha Archive
      </h1>

      <p style={{ color: "#aaa", fontSize: 17, marginBottom: 48 }}>
        Weekly Torah insights and teachings.
      </p>

      {/* Current week */}
      {latestWeek ? (
        <div
          style={{
            background: "#1a1a1a",
            border: "1px solid #2a2a2a",
            borderRadius: 10,
            padding: "28px",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontSize: 12,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "#a78bfa",
              marginBottom: 10,
            }}
          >
            This Week
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>
            {latestWeek.parshaName}
          </h2>

          {latestWeek.entries.length === 0 ? (
            <p style={{ color: "#aaa", fontSize: 15 }}>No PDFs available yet.</p>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                marginBottom: 20,
              }}
            >
              {latestWeek.entries.map((entry) => (
                <a
                  key={entry.id}
                  href={entry.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "#111",
                    border: "1px solid #2a2a2a",
                    borderRadius: 8,
                    padding: "12px 16px",
                    color: "#f0f0f0",
                    fontSize: 15,
                  }}
                >
                  <span>{entry.title}</span>
                  <span style={{ color: "#a78bfa", fontSize: 13 }}>
                    Open PDF →
                  </span>
                </a>
              ))}
            </div>
          )}

          <Link href={`/week/${latestWeek.slug}`} style={{ fontSize: 14, color: "#a78bfa" }}>
            View full page →
          </Link>
        </div>
      ) : (
        <div
          style={{
            background: "#1a1a1a",
            border: "1px solid #2a2a2a",
            borderRadius: 10,
            padding: "28px",
            marginBottom: 32,
            color: "#aaa",
            fontSize: 15,
          }}
        >
          No published parshiyos yet.
        </div>
      )}

      {/* Archive link */}
      <Link
        href="/archive"
        style={{
          display: "inline-block",
          border: "1px solid #333",
          color: "#f0f0f0",
          padding: "11px 28px",
          borderRadius: 8,
          fontWeight: 500,
          fontSize: 15,
        }}
      >
        Browse Full Archive →
      </Link>
    </main>
  );
} 
