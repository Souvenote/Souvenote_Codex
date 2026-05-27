"use client";

import Link from "next/link";
import { Cormorant_Garamond, Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["300", "400", "600"],
  subsets: ["latin"],
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "600"],
  subsets: ["latin"],
  display: "swap",
});

const savedItems: Array<{ title: string; type: string; expires: string }> = [];

export default function LibraryPage() {
  return (
    <main
      className={`${poppins.className} min-h-screen px-6 pb-16 pt-28`}
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <div className="mx-auto flex min-h-[70vh] w-full max-w-5xl flex-col justify-center gap-10">
        <div className="space-y-3 text-center">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
            Library
          </p>
          <h1
            className={`${cormorant.className} text-4xl font-light italic sm:text-5xl`}
            style={{ color: "var(--text-primary)" }}
          >
            My Cards &amp; Songs
          </h1>
          <p
            className="mx-auto max-w-xl text-sm font-light leading-7"
            style={{ color: "var(--text-secondary)" }}
          >
            Your saved designs and songs will appear here for 30 days while you
            finish, review, and purchase them.
          </p>
        </div>

        {savedItems.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedItems.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border p-5"
                style={{
                  background: "var(--bg-warm)",
                  borderColor: "rgba(183,110,121,0.2)",
                }}
              >
                <p
                  className="text-xs uppercase tracking-[0.16em]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.type}
                </p>
                <h2 className="mt-2 text-base font-semibold">{item.title}</h2>
                <p
                  className="mt-3 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Saved until {item.expires}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <section
            className="mx-auto w-full max-w-2xl rounded-xl border px-6 py-10 text-center"
            style={{
              background: "var(--bg-warm)",
              borderColor: "rgba(183,110,121,0.2)",
            }}
          >
            <h2
              className={`${cormorant.className} text-2xl font-light italic`}
              style={{ color: "var(--text-primary)" }}
            >
              Nothing saved yet
            </h2>
            <p
              className="mx-auto mt-3 max-w-md text-sm leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              Start with a template or generate a new card, then come back here
              to find your saved work.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/options"
                className="btn-matte rounded-md px-5 py-3 text-sm font-medium"
              >
                Choose Creation Path
              </Link>
              <Link
                href="/cards"
                className="btn-dark-secondary rounded-md px-5 py-3 text-sm font-medium"
              >
                Build my card
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
