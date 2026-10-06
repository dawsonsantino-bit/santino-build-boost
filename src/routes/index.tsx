import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SantinoTech — Custom CRMs for Construction" },
      {
        name: "description",
        content:
          "SantinoTech builds custom CRMs for construction companies — project tracking, leads, crews, quotes and invoices in one engineered system. Marketing, sales, and hiring on the side.",
      },
      { property: "og:title", content: "SantinoTech — Custom CRMs for Construction" },
      {
        property: "og:description",
        content:
          "Custom CRMs built for the job site, not the boardroom. Plus marketing, sales, and hiring for construction firms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SantinoTech — Custom CRMs for Construction" },
      {
        name: "twitter:description",
        content:
          "Custom CRMs built for the job site, not the boardroom. Plus marketing, sales, and hiring for construction firms.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [mode, setMode] = useState<"demo" | "quote">("demo");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  function openForm(m: "demo" | "quote") {
    setMode(m);
    setSent(false);
    const el = document.getElementById("contact-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("contact-name")?.focus({ preventScroll: true }), 500);
  }

  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(false);
    const type = mode === "demo" ? "Demo request" : "Quote request";
    try {
      const res = await fetch("https://formsubmit.co/ajax/dawson.santino@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[SantinoTech] ${type} — ${form.name}`,
          _template: "table",
          _captcha: "false",
          _replyto: form.email,
          Type: type,
          Name: form.name,
          Company: form.company || "—",
          Phone: form.phone || "—",
          Email: form.email,
          Message: form.message || "—",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error("send failed");
      setSent(true);
      setForm({ name: "", company: "", phone: "", email: "", message: "" });
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink text-white font-sans antialiased selection:bg-amber selection:text-ink">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-ink/90 border-b border-line backdrop-blur">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 grid place-items-center bg-amber text-ink font-mono font-semibold text-sm rounded-[min(1vw,8px)]">
              ST
            </div>
            <span className="font-display font-semibold text-lg tracking-tight text-white">
              Santino<span className="text-amber">Tech</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-mono text-[13px] text-concrete">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#crm" className="hover:text-white transition-colors">The CRM</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#proof" className="hover:text-white transition-colors">Results</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#contact-form"
              onClick={(e) => { e.preventDefault(); openForm("quote"); }}
              className="hidden sm:inline font-mono text-[13px] text-concrete hover:text-white transition-colors"
            >
              Get a quote
            </a>
            <a
              href="#contact-form"
              onClick={(e) => { e.preventDefault(); openForm("demo"); }}
              className="font-mono text-[13px] font-medium bg-amber text-ink px-4 py-2 rounded-[min(1vw,8px)] hover:bg-amber/90 transition-colors"
            >
              Book a demo
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-ink overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(transparent 39px, rgba(139,146,156,0.07) 40px),linear-gradient(90deg, transparent 39px, rgba(139,146,156,0.07) 40px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] text-concrete border border-line rounded-full px-3 py-1 mb-6">
              <span className="size-1.5 bg-amber rounded-full" /> CRM ENGINEERING FOR CONSTRUCTION
            </div>
            <h1 className="font-display font-semibold text-white text-4xl sm:text-5xl lg:text-6xl leading-none tracking-tight text-balance max-w-[20ch]">
              The CRM built for the <span className="text-amber">job site</span>, not the boardroom.
            </h1>
            <p className="mt-6 font-sans text-base sm:text-lg text-concrete leading-relaxed text-pretty max-w-[52ch]">
              We design and build custom CRMs that track your leads, crews, quotes, and invoices in one place — then handle your marketing, sales, and hiring so you can stay on site.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                onClick={(e) => { e.preventDefault(); openForm("demo"); }}
                className="font-mono text-sm font-medium bg-amber text-ink px-6 py-3 rounded-[min(1vw,10px)] hover:bg-amber/90 transition-colors"
              >
                Book a demo
              </a>
              <a
                href="#crm"
                className="font-mono text-sm text-white px-6 py-3 rounded-[min(1vw,10px)] border border-line hover:border-concrete transition-colors"
              >
                See the CRM
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] text-concrete">
              <span>PROJECT TRACKING</span>
              <span>CREW ROSTER</span>
              <span>QUOTE → INVOICE</span>
            </div>
          </div>

          {/* CRM MOCKUP */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-amber/80" />
                  <span className="size-2.5 rounded-full bg-concrete/40" />
                  <span className="size-2.5 rounded-full bg-concrete/40" />
                </div>
                <span className="font-mono text-[11px] text-concrete">santinotech.net / dashboard</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="rounded-[10px] bg-ink/60 p-3">
                  <p className="font-mono text-[11px] text-concrete">ACTIVE JOBS</p>
                  <p className="font-display font-semibold text-2xl text-white mt-1">14</p>
                </div>
                <div className="rounded-[10px] bg-ink/60 p-3">
                  <p className="font-mono text-[11px] text-concrete">OPEN QUOTES</p>
                  <p className="font-display font-semibold text-2xl text-white mt-1">9</p>
                </div>
                <div className="rounded-[10px] bg-ink/60 p-3">
                  <p className="font-mono text-[11px] text-concrete">CREWS ON SITE</p>
                  <p className="font-display font-semibold text-2xl text-amber mt-1">6</p>
                </div>
              </div>
              <div className="rounded-[10px] bg-ink/60 p-3">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] text-concrete">PIPELINE</span>
                  <span className="font-mono text-[11px] text-amber">+18% MoM</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-concrete w-24 shrink-0">Leads</span>
                    <div className="h-2 flex-1 bg-line rounded-full overflow-hidden">
                      <div className="h-full w-4/5 bg-amber" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-concrete w-24 shrink-0">Quotes</span>
                    <div className="h-2 flex-1 bg-line rounded-full overflow-hidden">
                      <div className="h-full w-3/5 bg-amber/70" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-concrete w-24 shrink-0">Invoices</span>
                    <div className="h-2 flex-1 bg-line rounded-full overflow-hidden">
                      <div className="h-full w-2/5 bg-amber/50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES BENTO */}
      <section id="services" className="bg-graphite">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
          <div className="mb-10">
            <p className="font-mono text-[12px] text-amber mb-3">/ 01 — SERVICES</p>
            <h2 className="font-display font-semibold text-white text-3xl sm:text-4xl leading-tight tracking-tight text-balance max-w-[40ch]">
              One partner for the software and the growth around it.
            </h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-2xl bg-panel ring-1 ring-black/5 p-6 sm:p-8 hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-[11px] text-ink bg-amber px-2 py-0.5 rounded">PRIMARY</span>
                <span className="font-mono text-[11px] text-concrete">CUSTOM CRM</span>
              </div>
              <h3 className="font-display font-semibold text-white text-2xl sm:text-3xl tracking-tight text-balance max-w-[35ch]">
                Custom CRM builds for construction
              </h3>
              <p className="mt-3 font-sans text-base text-concrete leading-relaxed text-pretty max-w-[56ch]">
                Purpose-built systems around how your crews actually work — project tracking, lead capture, quotes, and invoicing wired into one dashboard.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="font-mono text-[11px] text-concrete border border-line rounded px-2 py-1">Project tracking</span>
                <span className="font-mono text-[11px] text-concrete border border-line rounded px-2 py-1">Leads</span>
                <span className="font-mono text-[11px] text-concrete border border-line rounded px-2 py-1">Crews</span>
                <span className="font-mono text-[11px] text-concrete border border-line rounded px-2 py-1">Quotes</span>
                <span className="font-mono text-[11px] text-concrete border border-line rounded px-2 py-1">Invoices</span>
              </div>
            </div>
            <div className="grid grid-rows-3 gap-4">
              <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
                <span className="font-mono text-[11px] text-concrete">SECONDARY</span>
                <h3 className="mt-2 font-display font-semibold text-white text-xl tracking-tight">Marketing</h3>
                <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Local campaigns and lead funnels that fill your pipeline.</p>
              </div>
              <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
                <span className="font-mono text-[11px] text-concrete">SECONDARY</span>
                <h3 className="mt-2 font-display font-semibold text-white text-xl tracking-tight">Sales</h3>
                <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Outbound and follow-up systems that close the quote.</p>
              </div>
              <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
                <span className="font-mono text-[11px] text-concrete">SECONDARY</span>
                <h3 className="mt-2 font-display font-semibold text-white text-xl tracking-tight">Hiring</h3>
                <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Recruiting for the crews and roles you can't fill.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CRM SHOWCASE */}
      <section id="crm" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
          <div className="mb-10">
            <p className="font-mono text-[12px] text-amber mb-3">/ 02 — THE CRM</p>
            <h2 className="font-display font-semibold text-white text-3xl sm:text-4xl leading-tight tracking-tight text-balance max-w-[40ch]">
              Everything on the job, in one engineered view.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
              <p className="font-mono text-[11px] text-amber">01</p>
              <h3 className="mt-3 font-display font-semibold text-white text-lg tracking-tight">Project tracking</h3>
              <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Stage, budget, and deadline for every build — updated from the field.</p>
            </div>
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
              <p className="font-mono text-[11px] text-amber">02</p>
              <h3 className="mt-3 font-display font-semibold text-white text-lg tracking-tight">Lead capture</h3>
              <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Every inquiry logged, scored, and routed to the right rep.</p>
            </div>
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
              <p className="font-mono text-[11px] text-amber">03</p>
              <h3 className="mt-3 font-display font-semibold text-white text-lg tracking-tight">Crew roster</h3>
              <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Who's on site, what they're paid, and where they're headed next.</p>
            </div>
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
              <p className="font-mono text-[11px] text-amber">04</p>
              <h3 className="mt-3 font-display font-semibold text-white text-lg tracking-tight">Quotes</h3>
              <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Build a quote in minutes and send it straight to the client.</p>
            </div>
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-6 hover:-translate-y-1 transition-transform">
              <p className="font-mono text-[11px] text-amber">05</p>
              <h3 className="mt-3 font-display font-semibold text-white text-lg tracking-tight">Invoices</h3>
              <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">Turn accepted quotes into invoices and track payment.</p>
            </div>
            <div className="rounded-2xl bg-amber text-ink p-6 hover:-translate-y-1 transition-transform">
              <p className="font-mono text-[11px] text-ink/70">06</p>
              <h3 className="mt-3 font-display font-semibold text-ink text-lg tracking-tight">Built to fit</h3>
              <p className="mt-2 font-sans text-sm text-ink/80 leading-relaxed text-pretty">No off-the-shelf templates. We engineer it around your workflow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-graphite">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
          <div className="mb-10">
            <p className="font-mono text-[12px] text-amber mb-3">/ 03 — PROCESS</p>
            <h2 className="font-display font-semibold text-white text-3xl sm:text-4xl leading-tight tracking-tight text-balance max-w-[40ch]">
              How we build it.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: "01", t: "Discover", d: "We map your workflow, crews, and where the current tools break." },
              { n: "02", t: "Design", d: "We blueprint the system — data, screens, and integrations." },
              { n: "03", t: "Build", d: "We engineer the CRM and wire it to your stack in sprints." },
              { n: "04", t: "Deploy", d: "We train your team and stay on for marketing, sales, and hiring." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-panel ring-1 ring-black/5 p-6">
                <p className="font-display font-semibold text-amber text-3xl">{s.n}</p>
                <h3 className="mt-4 font-display font-semibold text-white text-lg tracking-tight">{s.t}</h3>
                <p className="mt-2 font-sans text-sm text-concrete leading-relaxed text-pretty">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF BAND */}
      <section id="proof" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-mono text-[12px] text-amber mb-3">/ 04 — RESULTS</p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-display font-semibold text-white text-5xl sm:text-6xl tracking-tight">3.2×</p>
                  <p className="mt-2 font-mono text-[12px] text-concrete">Faster quote turnaround</p>
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-5xl sm:text-6xl tracking-tight">41%</p>
                  <p className="mt-2 font-mono text-[12px] text-concrete">Fewer missed leads</p>
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-5xl sm:text-6xl tracking-tight">120+</p>
                  <p className="mt-2 font-mono text-[12px] text-concrete">Crews on the platform</p>
                </div>
                <div>
                  <p className="font-display font-semibold text-amber text-5xl sm:text-6xl tracking-tight">$8M</p>
                  <p className="mt-2 font-mono text-[12px] text-concrete">Invoices tracked yearly</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-panel ring-1 ring-black/5 p-8">
              <p className="font-display font-medium text-white text-xl sm:text-2xl leading-snug text-pretty">
                "SantinoTech rebuilt our whole pipeline. We stopped chasing quotes in spreadsheets and started closing them from one screen."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="size-10 rounded-full bg-amber/20 grid place-items-center font-mono text-[12px] text-amber">MR</div>
                <div>
                  <p className="font-sans text-sm text-white">Marcus Reed</p>
                  <p className="font-mono text-[11px] text-concrete">Owner, Reed Structural</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + CONTACT FORM */}
      <section id="contact" className="bg-amber">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12">
          {/* Left: pitch + direct contact */}
          <div>
            <p className="font-mono text-[12px] text-ink/70 mb-3">/ 05 — START</p>
            <h2 className="font-display font-semibold text-ink text-4xl sm:text-5xl leading-none tracking-tight text-balance max-w-[18ch]">
              Ready to build the CRM your crews deserve?
            </h2>
            <p className="mt-5 font-sans text-base sm:text-lg text-ink/80 leading-relaxed text-pretty max-w-[46ch]">
              Book a demo or request a quote. We'll map your workflow and show you the system in a week.
            </p>
            <div className="mt-7 flex flex-col gap-2 font-mono text-sm">
              <a href="tel:+14695454459" className="inline-flex items-center gap-2 text-ink font-semibold text-lg tracking-tight hover:underline">
                <span className="size-2 bg-ink rounded-full" /> 469-545-4459
              </a>
              <a href="mailto:dawson.santino@gmail.com" className="inline-flex items-center gap-2 text-ink/90 hover:text-ink hover:underline">
                <span className="size-2 bg-ink/60 rounded-full" /> dawson.santino@gmail.com
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openForm("demo")}
                className="font-mono text-sm font-medium bg-ink text-white px-6 py-3 rounded-[10px] hover:bg-ink/90 transition-colors"
              >
                Book a demo
              </button>
              <button
                type="button"
                onClick={() => openForm("quote")}
                className="font-mono text-sm font-medium text-ink px-6 py-3 rounded-[10px] border border-ink/40 hover:border-ink transition-colors"
              >
                Get a quote
              </button>
            </div>
          </div>

          {/* Right: working form */}
          <div id="contact-form" className="rounded-2xl bg-ink p-6 sm:p-8 text-white scroll-mt-20">
            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-concrete">
                {mode === "demo" ? "Demo request" : "Quote request"}
              </span>
              <span className="font-mono text-[11px] text-amber">santinotech.net</span>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-concrete">Name</span>
                  <input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-[10px] bg-panel border border-line px-3 py-2.5 font-sans text-sm text-white placeholder:text-concrete/50 focus:outline-none focus:border-amber"
                    placeholder="Dale Merritt"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-concrete">Company</span>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="mt-1.5 w-full rounded-[10px] bg-panel border border-line px-3 py-2.5 font-sans text-sm text-white placeholder:text-concrete/50 focus:outline-none focus:border-amber"
                    placeholder="Merritt & Sons Builders"
                  />
                </label>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-concrete">Phone</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-[10px] bg-panel border border-line px-3 py-2.5 font-sans text-sm text-white placeholder:text-concrete/50 focus:outline-none focus:border-amber"
                    placeholder="469-555-0123"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-concrete">Email</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-[10px] bg-panel border border-line px-3 py-2.5 font-sans text-sm text-white placeholder:text-concrete/50 focus:outline-none focus:border-amber"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="font-mono text-[11px] uppercase tracking-wider text-concrete">
                  {mode === "demo" ? "What do you want to see in the demo?" : "Tell us about the project"}
                </span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-[10px] bg-panel border border-line px-3 py-2.5 font-sans text-sm text-white placeholder:text-concrete/50 focus:outline-none focus:border-amber resize-none"
                  placeholder="Crew tracking, quoting, invoices…"
                />
              </label>
              {sent ? (
                <div className="rounded-[10px] bg-amber/15 border border-amber/40 px-4 py-3 font-mono text-[13px] text-amber">
                  Request sent. We'll be in touch within a day — or call/text 469-545-4459 anytime.
                </div>
              ) : (
                <>
                {error && (
                  <div className="rounded-[10px] bg-destructive/15 border border-destructive/40 px-4 py-3 font-mono text-[13px] text-white">
                    Couldn't send right now. Please call or text 469-545-4459 or email dawson.santino@gmail.com.
                  </div>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full font-mono text-sm font-medium bg-amber text-ink px-6 py-3 rounded-[10px] hover:bg-amber/90 transition-colors"
                >
                  {sending ? "Sending…" : mode === "demo" ? "Send demo request" : "Send quote request"}
                </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="size-8 grid place-items-center bg-amber text-ink font-mono font-semibold text-sm rounded-[min(1vw,8px)]">
                ST
              </div>
              <span className="font-display font-semibold text-lg tracking-tight text-white">
                Santino<span className="text-amber">Tech</span>
              </span>
            </div>
            <div className="font-mono text-[13px] text-concrete">
              <a href="https://santinotech.net" className="hover:text-white transition-colors">santinotech.net</a>
              <span className="mx-3 text-line">/</span>
              <a href="mailto:dawson.santino@gmail.com" className="hover:text-white transition-colors">dawson.santino@gmail.com</a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row justify-between gap-2 font-mono text-[11px] text-concrete">
            <span>© 2026 SantinoTech. Built for the job site.</span>
            <span>CRM · Marketing · Sales · Hiring</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
