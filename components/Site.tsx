import Image from "next/image";
import { content, links, type Locale } from "@/content/site";
import Header from "./Header";
import CopyEmail from "./CopyEmail";
import AuraChat from "./AuraChat";
import ProjectVisual, { type VisualKind } from "./ProjectVisual";

function SectionHead({ kicker, title, id }: { kicker: string; title: string; id: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{kicker}</p>
      <h2 id={id} className="max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12L12 4M6 4h6v6" />
    </svg>
  );
}

export default function Site({ locale }: { locale: Locale }) {
  const c = content[locale];
  const [aura, ...rest] = c.work.items;
  const visuals: VisualKind[] = ["tunnel", "flow", "browser", "browser", "browser", "browser"];

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
        {locale === "en" ? "Skip to content" : "Ir al contenido"}
      </a>
      <Header locale={locale} nav={c.nav} />

      <main id="main">
        {/* Portada */}
        <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="glow pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:pb-24">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-[11px] text-muted sm:text-xs">
                <span className="pulse-dot inline-block size-1.5 rounded-full bg-accent" />
                {c.hero.status}
              </p>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">{c.hero.eyebrow}</p>
              <h1 className="font-display text-[1.85rem] font-semibold [overflow-wrap:break-word] min-[360px]:text-[2.2rem] min-[400px]:text-[2.6rem] leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.4rem]">
                {c.hero.title} <span className="text-accent">{c.hero.titleAccent}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{c.hero.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
                >
                  {c.hero.ctaPrimary} <Arrow />
                </a>
                <a href="#work" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-faint">
                  {c.hero.ctaSecondary}
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
                <Image
                  src="/ray.jpg"
                  alt={locale === "en" ? "Portrait of Ray Loria" : "Retrato de Ray Loria"}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover object-[35%_center] grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-2xl backdrop-blur sm:-left-8">
                <p className="font-mono text-[11px] text-muted">{locale === "en" ? "Founder" : "Fundador"}</p>
                <p className="font-display text-sm font-semibold">Pura Technologies</p>
              </div>
            </div>
          </div>

          {/* Pruebas */}
          <div className="relative border-y border-line bg-surface/40">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
              {c.proof.map((p, i) => (
                <div key={p.label} className={`py-7 sm:py-9 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}>
                  <dt className="sr-only">{p.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.value}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{p.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Servicios */}
        <section aria-labelledby="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <SectionHead id="services" kicker={c.services.kicker} title={c.services.title} />
          <div className="grid gap-4 sm:grid-cols-2">
            {c.services.items.map((s) => (
              <article key={s.tag} className="reveal group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-faint sm:p-8">
                <p className="font-mono text-xs text-accent">{s.tag}</p>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-ink/90">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Proyectos */}
        <section aria-labelledby="work" className="border-t border-line bg-surface/30">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <SectionHead id="work" kicker={c.work.kicker} title={c.work.title} />

            {/* Destacado: Aura */}
            <article className="reveal grid gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
              <div>
                <span className="inline-block rounded-full bg-accent/15 px-2.5 py-1 font-mono text-[11px] text-accent">{c.work.ownBadge}</span>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{aura.name}</h3>
                <p className="mt-1 text-muted">{aura.label}</p>
                <p className="mt-5 leading-relaxed text-ink/90">{aura.summary}</p>
                <ul className="mt-6 space-y-2.5">
                  {aura.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-ink/90">
                      <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M3 8.5l3 3 7-7" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                  {aura.stack.map((s) => (
                    <li key={s} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <AuraChat locale={locale} />
            </article>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p, i) => (
                <article key={p.name} className="reveal flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg/60">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={locale === "en" ? `Anonymized screenshot — ${p.label}` : `Captura anonimizada — ${p.label}`}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <ProjectVisual kind={visuals[i]} seed={i} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className={`self-start rounded-full px-2.5 py-1 font-mono text-[11px] ${
                        p.kind === "own" ? "bg-accent/15 text-accent" : "border border-line text-muted"
                      }`}
                    >
                      {p.kind === "own" ? c.work.ownBadge : c.work.clientBadge}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{p.name}</h3>
                    <p className="text-sm text-muted">{p.label}</p>
                    <p className="mt-4 text-sm leading-relaxed text-ink/85">{p.summary}</p>
                    <ul className="mt-4 space-y-1.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-2 text-[13px] leading-snug text-muted">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Stack">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10.5px] text-faint">
                          {s}
                        </li>
                      ))}
                    </ul>
                    {p.link && (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noopener"
                        className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent hover:underline"
                      >
                        {p.link.text} <Arrow />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-faint">{c.work.note}</p>
          </div>
        </section>

        {/* Proceso */}
        <section aria-labelledby="process" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <SectionHead id="process" kicker={c.process.kicker} title={c.process.title} />
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="bg-bg p-6 sm:p-7">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Stack */}
        <section aria-labelledby="stack" className="border-t border-line bg-surface/30">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <SectionHead id="stack" kicker={c.stack.kicker} title={c.stack.title} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.stack.groups.map((g) => (
                <div key={g.name} className="rounded-2xl border border-line bg-surface p-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{g.name}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <li key={t} className="rounded-lg border border-line bg-bg px-2.5 py-1.5 text-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre mí */}
        <section aria-labelledby="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHead id="about" kicker={c.about.kicker} title={c.about.title} />
              <div className="space-y-5 text-lg leading-relaxed text-muted">
                {c.about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <dl className="self-end divide-y divide-line rounded-2xl border border-line bg-surface">
              {c.about.facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-faint">{f.label}</dt>
                  <dd className="text-sm sm:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contacto */}
        <section aria-labelledby="contact" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 sm:px-12 sm:py-20">
            <div className="glow pointer-events-none absolute -right-40 -top-40 h-[420px] w-[620px]" />
            <div className="relative">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{c.contact.kicker}</p>
              <h2 id="contact" className="max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                {c.contact.title}
              </h2>
              <p className="mt-5 max-w-xl text-muted sm:text-lg">{c.contact.body}</p>

              <div className="mt-10 flex max-w-xl items-center gap-3 rounded-2xl border border-line bg-bg p-2 pl-4">
                <span className="sr-only">{c.contact.emailLabel}</span>
                <a href={`mailto:${links.email}`} className="min-w-0 flex-1 truncate font-mono text-[13px] text-ink hover:text-accent sm:text-base">
                  {links.email}
                </a>
                <CopyEmail email={links.email} copy={c.contact.copy} copied={c.contact.copied} />
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-faint"
                >
                  LinkedIn <Arrow />
                </a>
                <a
                  href={links.upwork}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-faint"
                >
                  Upwork <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} Ray Loria · Pura Technologies. {c.footer.rights}
          </p>
          <p className="font-mono">{c.footer.built}</p>
        </div>
      </footer>
    </>
  );
}
