"use client";

import { useState, type FormEvent } from "react";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  need: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  need: "New website",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [sent, setSent] = useState(false);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote request — ${form.business || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nPhone: ${form.phone}\nWhat they need: ${form.need}\n\nDetails:\n${form.message}`,
    );
    window.location.href = `mailto:hello@asteria.studio?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="px-[var(--pad)] py-28 md:py-36">
      <div className="mx-auto max-w-3xl">
        <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
          get in touch
        </span>
        <h2 className="logo text-fg text-[clamp(32px,6vw,64px)] mt-4 mb-5">
          Let&apos;s get you more clients
        </h2>
        <p className="text-fg/70 text-lg max-w-xl mb-12">
          Tell us a bit about your business and what you need. We&apos;ll come back to you within
          one working day &mdash; no obligation, no jargon, no pressure.
        </p>

        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium text-fg/80">
              Your name
            </label>
            <input
              id="name"
              required
              className="field"
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Jane Smith"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="business" className="text-sm font-medium text-fg/80">
              Business name
            </label>
            <input
              id="business"
              className="field"
              type="text"
              value={form.business}
              onChange={(e) => update("business", e.target.value)}
              placeholder="Smith Plumbing & Heating"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-fg/80">
              Email
            </label>
            <input
              id="email"
              required
              className="field"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="jane@smithplumbing.co.uk"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-sm font-medium text-fg/80">
              Phone (optional)
            </label>
            <input
              id="phone"
              className="field"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="07123 456789"
            />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="need" className="text-sm font-medium text-fg/80">
              What do you need?
            </label>
            <select
              id="need"
              className="field"
              value={form.need}
              onChange={(e) => update("need", e.target.value)}
            >
              <option>New website</option>
              <option>Redesign of an existing site</option>
              <option>Help getting found on Google</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="message" className="text-sm font-medium text-fg/80">
              Tell us about your business
            </label>
            <textarea
              id="message"
              className="field"
              rows={4}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="What you do, where you're based, and what you're hoping to get from a new site."
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-5 mt-2">
            <button type="submit" className="btn btn-primary">
              Send my details
            </button>
            {sent && (
              <span className="text-sm text-fg/60" role="status">
                Opening your email app to send this through &mdash; thanks!
              </span>
            )}
          </div>
        </form>

        <p className="mt-10 text-sm text-fg/60">
          Prefer email? Reach us directly at{" "}
          <a href="mailto:hello@asteria.studio" className="text-accent font-medium hover:underline">
            hello@asteria.studio
          </a>
        </p>
      </div>
    </section>
  );
}
