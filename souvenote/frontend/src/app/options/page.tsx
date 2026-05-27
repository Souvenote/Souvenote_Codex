"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Poppins, Cormorant_Garamond } from "next/font/google";
import PricingModal from "@/components/PricingModal";

const poppins = Poppins({
  weight: ["200", "400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  weight: ["300", "400"],
  subsets: ["latin"],
  display: "swap",
});

// Simulated credit balance. Swap with real auth/credits context when the backend is ready.
const USER_CREDITS = { tokens: 0 };
const hasCredits = USER_CREDITS.tokens > 0;

const OPTIONS = [
  {
    label: "Personalize a Template",
    description: "Choose a curated design and customize it your way.",
    href: "/cards",
    gated: true,
    kind: "template",
    meta: "1 credit",
    thumbnails: ["Horoscope", "On This Day", "Birthday", "Anniversary"],
  },
  {
    label: "Build My Card",
    description: "Answer a few questions and AI will generate your design.",
    href: "/create",
    gated: true,
    kind: "build",
    meta: "1 credit",
    thumbnails: null,
  },
  {
    label: "Community Cards",
    description:
      "Browse shared cards. Sending is free; remixing uses a credit.",
    href: "/cards?community=true",
    gated: false,
    kind: "community",
    meta: "Free to browse",
    thumbnails: null,
  },
  {
    label: "My Cards & Songs",
    description: "Resume drafts and mail saved cards with attached songs.",
    href: "/my-cards",
    gated: false,
    kind: "library",
    meta: "Always open",
    thumbnails: null,
  },
];

function OptionIcon({ kind }: { kind: string }) {
  const common = "w-8 h-8";

  if (kind === "community") {
    return (
      <svg
        className={common}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 11.25a3.25 3.25 0 100-6.5 3.25 3.25 0 000 6.5zM17 12a2.75 2.75 0 100-5.5 2.75 2.75 0 000 5.5zM2.75 20c.65-3.35 2.95-5.25 5.25-5.25S12.6 16.65 13.25 20M13.75 18.5c.75-2.35 2.35-3.55 4-3.55 1.8 0 3.2 1.2 3.75 3.55"
        />
      </svg>
    );
  }

  if (kind === "library") {
    return (
      <svg
        className={common}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 6.5h12a2 2 0 012 2v11h-12a2 2 0 01-2-2v-11zM8 6.5v-2h11.5v12M8.25 11h6M8.25 14.5h4"
        />
      </svg>
    );
  }

  return (
    <svg
      className={common}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM17.25 8.25l.376 1.316c.165.58.619 1.034 1.199 1.199l1.316.376-1.316.376a1.875 1.875 0 00-1.199 1.199l-.376 1.316-.376-1.316a1.875 1.875 0 00-1.199-1.199l-1.316-.376 1.316-.376a1.875 1.875 0 001.199-1.199l.376-1.316z"
      />
    </svg>
  );
}

export default function OptionsPage() {
  const router = useRouter();
  const [showPricing, setShowPricing] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  function handleOptionClick(option: (typeof OPTIONS)[number]) {
    if (option.gated && !hasCredits) {
      setPendingHref(option.href);
      setShowPricing(true);
      return;
    }

    router.push(option.href);
  }

  function handleModalClose() {
    setShowPricing(false);
    setPendingHref(null);
  }

  function handlePurchaseContinue() {
    const nextHref = pendingHref;
    setShowPricing(false);
    setPendingHref(null);

    if (nextHref) {
      router.push(nextHref);
    }
  }

  return (
    <>
      {showPricing && (
        <PricingModal
          onClose={handleModalClose}
          onContinue={handlePurchaseContinue}
        />
      )}

      <main
        className={`${poppins.className} h-[100dvh] overflow-hidden flex flex-col items-center justify-center px-4 pt-24 pb-5 sm:px-6 sm:pt-28 sm:pb-8`}
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
        }}
      >
        <div className="flex h-full min-h-0 w-full max-w-4xl flex-col justify-center gap-4 sm:gap-6">
          <div className="shrink-0 text-center space-y-2">
            <p
              className="section-label text-[0.6rem] sm:text-[0.6875rem]"
              style={{ color: "var(--accent-bronze)" }}
            >
              Credits: {USER_CREDITS.tokens}
            </p>
            <h1
              className={`${cormorant.className} italic text-2xl sm:text-4xl font-light`}
              style={{ color: "var(--text-primary)" }}
            >
              Personalize a Template
            </h1>
            <p
              className="font-extralight text-xs sm:text-sm max-w-lg mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Start with a curated design, or choose another creation path
              below. Credit-gated tools open after you add a pack.
            </p>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3 sm:gap-5">
            {OPTIONS.map((opt) => {
              const locked = opt.gated && !hasCredits;

              return (
                <button
                  key={opt.label}
                  onClick={() => handleOptionClick(opt)}
                  className="group flex min-h-0 flex-col overflow-hidden rounded-xl border-2 text-left transition-all sm:rounded-2xl"
                  style={{
                    background: "var(--bg-warm)",
                    borderColor: locked
                      ? "rgba(183,110,121,0.38)"
                      : "rgba(183,110,121,0.2)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "var(--accent-bronze)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = locked
                      ? "rgba(183,110,121,0.38)"
                      : "rgba(183,110,121,0.2)")
                  }
                >
                  <div
                    className="flex min-h-0 flex-1 items-center justify-center p-3 sm:p-5"
                    style={{ background: "var(--bg-cream)" }}
                  >
                    {opt.thumbnails ? (
                      <div className="grid w-full max-w-[8.5rem] grid-cols-2 gap-1.5 sm:max-w-[11.25rem] sm:gap-2">
                        {opt.thumbnails.map((name) => (
                          <div
                            key={name}
                            className="aspect-[5/7] rounded-md flex items-end p-1 sm:rounded-lg sm:p-1.5"
                            style={{
                              background: "var(--bg-warm)",
                              border: "1px solid rgba(183,110,121,0.15)",
                            }}
                          >
                            <span
                              className="text-[0.45rem] font-medium leading-tight sm:text-[0.5rem]"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {name}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div
                        className="flex flex-col items-center gap-2 sm:gap-3"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-full transition-colors sm:h-16 sm:w-16"
                          style={{
                            background: "var(--bg-warm)",
                            border: "1px solid rgba(183,110,121,0.15)",
                          }}
                        >
                          <OptionIcon kind={opt.kind} />
                        </div>
                        <span
                          className="text-[0.65rem] sm:text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {opt.meta}
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className="shrink-0 space-y-1.5 px-3 py-3 sm:space-y-2 sm:px-5 sm:py-4"
                    style={{
                      background: "var(--bg-warm)",
                      borderTop: "1px solid rgba(183,110,121,0.1)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p
                        className="text-xs font-semibold transition-colors group-hover:text-[var(--accent-bronze)] sm:text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {opt.label}
                      </p>
                      {locked && (
                        <span
                          className="text-[0.625rem] font-semibold uppercase tracking-[0.08em]"
                          style={{ color: "var(--accent-champagne)" }}
                        >
                          Add credits
                        </span>
                      )}
                    </div>
                    <p
                      className="line-clamp-2 text-[0.68rem] leading-relaxed sm:text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {opt.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
