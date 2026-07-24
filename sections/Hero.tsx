"use client";

import { useInView } from "@/hooks/useInView";

const trustPoints = [
  "Live in 2–3 weeks",
  "Fast, mobile-friendly builds",
  "Built to get you found on Google",
];

export default function Hero() {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section
      id="top"
      ref={ref}
      className={`relative min-h-screen flex flex-col justify-center gap-10 px-[var(--pad)] pt-36 pb-24 overflow-hidden reveal ${inView ? "is-visible" : ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--accent)" }}
      />

      <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
        Websites for tradespeople &amp; local businesses
      </span>

      <h1 className="logo text-fg text-[clamp(40px,9vw,110px)] max-w-5xl leading-[1.02]">
        Good-looking websites that get you more customers.
      </h1>

      <p className="text-fg/70 text-lg md:text-xl max-w-2xl">
        We design and build clean, modern websites for plumbers, electricians, builders,
        landscapers and local shops &mdash; built to get you found on Google and turn visitors
        into booked jobs.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <a href="#contact" className="btn btn-primary">
          Get a free quote
        </a>
        <a href="#process" className="btn btn-secondary">
          See how it works
        </a>
      </div>

      <ul className="flex flex-wrap gap-x-8 gap-y-3 mt-4">
        {trustPoints.map((point) => (
          <li key={point} className="flex items-center gap-2 text-sm text-fg/70">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8.5L6.2 11.5L13 4.5"
                stroke="var(--accent)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}
