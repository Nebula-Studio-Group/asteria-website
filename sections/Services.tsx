"use client";

import { useInView } from "@/hooks/useInView";

const services = [
  {
    n: "01",
    title: "Business websites",
    body: "A clean, modern website that shows off your work and makes it easy for customers to get in touch. Built to load fast and look right on every phone.",
  },
  {
    n: "02",
    title: "Getting found on Google",
    body: "We set up the local SEO basics — the right pages, the right structure, your business listed properly — so people searching for what you do can actually find you.",
  },
  {
    n: "03",
    title: "Quote & booking forms",
    body: "Simple forms built into your site so customers can request a quote or book you in, any time of day — no more missed calls or phone tag.",
  },
  {
    n: "04",
    title: "Clear calls to action",
    body: "Every page is built around one goal: getting visitors to contact you. No confusing menus, no dead ends — just a clear path to get in touch.",
  },
];

export default function Services() {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section
      id="services"
      ref={ref}
      className={`px-[var(--pad)] py-28 md:py-36 reveal ${inView ? "is-visible" : ""}`}
    >
      <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
        what we do
      </span>
      <h2 className="logo text-fg text-[clamp(32px,6vw,64px)] mt-4 mb-6 max-w-3xl">
        Everything your business needs to look good online
      </h2>
      <p className="text-fg/70 text-lg max-w-2xl mb-16">
        No bloated packages, no confusing add-ons. Just the things that actually get local
        businesses more clients.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s) => (
          <div
            key={s.n}
            className="rounded-2xl border border-fg/10 p-8 hover:border-accent/40 transition-colors"
          >
            <span className="text-accent font-semibold text-sm">{s.n}</span>
            <h3 className="logo text-fg text-2xl mt-3 mb-3">{s.title}</h3>
            <p className="text-fg/70 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
