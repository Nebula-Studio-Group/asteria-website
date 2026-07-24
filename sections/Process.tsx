"use client";

import { useInView } from "@/hooks/useInView";

const steps = [
  {
    n: "01",
    title: "Quick chat",
    body: "Tell us about your business and what you need. Fifteen minutes, no pressure, no jargon.",
  },
  {
    n: "02",
    title: "We design it",
    body: "You get a clean, modern design built around your services and your customers — ready to review within a few days.",
  },
  {
    n: "03",
    title: "We build & launch",
    body: "We wire up your contact forms, get your site running fast, and set up the local SEO basics so people can find you on Google.",
  },
  {
    n: "04",
    title: "You get more clients",
    body: "Enquiries start landing in your inbox. We stick around for tweaks, updates and support after launch.",
  },
];

export default function Process() {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section
      id="process"
      ref={ref}
      className={`px-[var(--pad)] py-28 md:py-36 bg-fg/5 reveal ${inView ? "is-visible" : ""}`}
    >
      <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
        how it works
      </span>
      <h2 className="logo text-fg text-[clamp(32px,6vw,64px)] mt-4 mb-16 max-w-3xl">
        From first chat to first enquiry
      </h2>

      <div className="grid md:grid-cols-4 gap-10 md:gap-8">
        {steps.map((s) => (
          <div key={s.n} className="flex flex-col gap-4">
            <span className="logo text-accent text-4xl">{s.n}</span>
            <h3 className="text-fg text-xl font-semibold">{s.title}</h3>
            <p className="text-fg/70 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
