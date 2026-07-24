"use client";

import { useInView } from "@/hooks/useInView";

const industries = [
  {
    title: "Plumbers",
    body: "Show up when someone's got a leak at 11pm — a site that gets you the call.",
  },
  {
    title: "Electricians",
    body: "Look established and trustworthy before the quote call even happens.",
  },
  {
    title: "Builders & contractors",
    body: "Show your work, list your services, and make it easy to get quote requests.",
  },
  {
    title: "Landscaping & gardening",
    body: "Seasonal work needs a steady stream of enquiries — your site should bring them in.",
  },
  {
    title: "Local shops & retail",
    body: "Opening hours, location and what you sell, clear above the fold.",
  },
  {
    title: "Salons & personal care",
    body: "Simple booking so clients can find you and book in without picking up the phone.",
  },
];

export default function Work() {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section
      id="work"
      ref={ref}
      className={`px-[var(--pad)] py-28 md:py-36 reveal ${inView ? "is-visible" : ""}`}
    >
      <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
        who we help
      </span>
      <h2 className="logo text-fg text-[clamp(32px,6vw,64px)] mt-4 mb-16 max-w-3xl">
        Built for tradespeople and local businesses
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((it) => (
          <div
            key={it.title}
            className="rounded-2xl border border-fg/10 p-7 hover:border-accent/40 transition-colors"
          >
            <h3 className="text-fg text-lg font-semibold mb-2">{it.title}</h3>
            <p className="text-fg/70 leading-relaxed text-sm">{it.body}</p>
          </div>
        ))}
      </div>

      <p className="text-fg/60 mt-12 max-w-2xl">
        Don&apos;t see your trade listed? If you deal directly with customers and want more of
        them, we can probably help — get in touch and we&apos;ll tell you straight.
      </p>
    </section>
  );
}
