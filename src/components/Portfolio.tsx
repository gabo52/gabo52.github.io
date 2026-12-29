import Image from "next/image";
import type { ReactNode } from "react";
import type { Content, LinkItem, Project } from "@/content/types";
import { isPending, LINKS, PENDING, SHOW_PENDING, SITE_URL } from "@/lib/site";
import { AgentTrace, ToolsFigure } from "./AgentTrace";
import { LangSwitch, NavLinks, ThemeToggle } from "./HeaderControls";
import { PendingChip, Txt } from "./Pending";
import { UltrasoundFigure } from "./UltrasoundFigure";

/* ---------- orden de proyectos ---------- */

/** Orden de aparición: primero lo más relevante para un puesto de AI Engineer. */
const PROJECT_ORDER = [
  "safago",
  "ferreteria-chatbot",
  "medical-flashcards-rag",
  "sentiment-cms",
  "pap-smear-analyzer",
  "video-frame-classifier",
  "ant-colony-routing",
  "project-management-platform",
  "ecommerce-sales-system",
];

const sortProjects = (items: Project[]) =>
  [...items].sort((a, b) => {
    const ia = PROJECT_ORDER.indexOf(a.id);
    const ib = PROJECT_ORDER.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

/* ---------- filtros de datos pendientes ---------- */

const visibleLinks = (links: LinkItem[]) => (SHOW_PENDING ? links : links.filter((l) => l.href));
const visibleText = (text: string | undefined): text is string => !!text && (SHOW_PENDING || !isPending(text));

function LinkRow({ links, pendingTitle }: { links: LinkItem[]; pendingTitle: string }) {
  const shown = visibleLinks(links);
  if (shown.length === 0) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
      {shown.map((l) => (
        <OutLink key={l.label} link={l} pendingTitle={pendingTitle} />
      ))}
    </div>
  );
}

function MetricsGrid({
  metrics,
  note,
  label,
  pendingTitle,
}: {
  metrics: Content["research"]["items"][number]["metrics"];
  note?: string;
  label: string;
  pendingTitle: string;
}) {
  const shown = SHOW_PENDING ? metrics : metrics.filter((m) => !isPending(m.value));
  if (shown.length === 0) return null;
  return (
    <>
      <ul
        aria-label={label}
        className={`mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line ${
          shown.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-2"
        }`}
      >
        {shown.map((m) => (
          <li key={m.label} className="bg-surface px-4 py-3">
            <p className="font-mono text-xl text-ink">
              {m.value === PENDING ? <PendingChip title={pendingTitle} /> : m.value}
            </p>
            <p className="mt-1 text-xs text-muted">{m.label}</p>
          </li>
        ))}
      </ul>
      {note && <p className="mt-2 font-mono text-xs leading-relaxed text-faint">{note}</p>}
    </>
  );
}

/* ---------- piezas pequeñas ---------- */

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OutLink({ link, pendingTitle }: { link: LinkItem; pendingTitle: string }) {
  if (!link.href) {
    if (!SHOW_PENDING) return null;
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-faint">
        {link.label} <PendingChip title={pendingTitle} />
      </span>
    );
  }
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent underline sm:min-h-8 decoration-accent/30 underline-offset-4 hover:decoration-accent"
    >
      {link.label}
      <Arrow />
    </a>
  );
}

function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-sm border border-line bg-bg px-2 py-0.5 font-mono text-xs text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
      <dt className="pt-0.5 font-mono text-xs tracking-widest text-faint uppercase">{label}</dt>
      <dd className="text-[0.95rem] leading-relaxed text-ink/90">{children}</dd>
    </div>
  );
}

/** Desplegable nativo: el texto sigue en el HTML (lectores de pantalla y buscadores) pero no satura la vista. */
function Details({ label, compact = false, children }: { label: string; compact?: boolean; children: ReactNode }) {
  return (
    <details className={`group ${compact ? "mt-1" : "mt-3"}`}>
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-sm text-sm text-muted transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        <svg viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4.5 2.5l3.5 3.5-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </summary>
      <div className="mt-2 border-l border-line pl-4">{children}</div>
    </details>
  );
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-faint uppercase">
      <span className="size-1.5 rounded-full bg-faint" aria-hidden="true" />
      {children}
    </h3>
  );
}

function ProjectFields({ p, ui }: { p: Project; ui: Content["ui"] }) {
  const rows = (
    [
      [ui.problem, p.problem],
      [ui.solution, p.solution],
      [ui.role, p.role],
      [ui.result, p.result],
      [ui.stack, p.stack.join(" · ")],
    ] as const
  ).filter(([, v]) => visibleText(v));
  return (
    <dl className="space-y-3 text-sm leading-relaxed">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="font-mono text-xs tracking-widest text-faint uppercase">{k}</dt>
          <dd className="mt-0.5 text-ink/90">
            <Txt title={ui.pendingTitle}>{v}</Txt>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Section({
  id,
  index,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-10 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-12">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs text-faint">{index}</p>
          <h2 id={`${id}-title`} className="mt-2 text-2xl font-semibold tracking-tight">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{intro}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function ButtonLink({ link }: { link: LinkItem }) {
  if (!link.href) return null;
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-md px-4 text-sm font-medium transition ${
        link.primary ? "bg-accent text-bg hover:opacity-85" : "border border-line bg-bg hover:border-accent"
      }`}
    >
      {link.label}
      <Arrow />
    </a>
  );
}

function CompactList({ title, items, ui }: { title: string; items: Project[]; ui: Content["ui"] }) {
  return (
    <div>
      <GroupTitle>{title}</GroupTitle>
      <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
        {items.map((p) => (
          <li key={p.id} className="px-4 pt-4 pb-1 sm:px-6">
            <div className={p.image ? "grid gap-4 md:grid-cols-[1fr_18rem] md:gap-6" : undefined}>
              <div>
                <h4 id={`${p.id}-t`} className="font-semibold tracking-tight">
                  {p.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-ink/90">{p.summary}</p>
                {p.highlight && <p className="mt-1.5 text-sm font-medium text-ink">{p.highlight}</p>}
                <p className="mt-1.5 text-xs text-muted max-sm:hidden">{p.stack.slice(0, 4).join(" · ")}</p>
              </div>
              {p.image && (
                <figure>
                  <Image
                    src={p.image.src}
                    width={p.image.width}
                    height={p.image.height}
                    alt={p.image.alt}
                    className="h-auto w-full rounded-md border border-line"
                  />
                  <figcaption className="mt-2 text-xs text-faint">{p.image.caption}</figcaption>
                </figure>
              )}
            </div>
            <div className="flex flex-wrap items-start gap-x-5">
              <Details label={ui.details} compact>
                <ProjectFields p={p} ui={ui} />
              </Details>
              {visibleLinks(p.links).map((l) => (
                <span key={l.label} className="order-first mt-1 inline-flex min-h-11 items-center">
                  <OutLink link={l} pendingTitle={ui.pendingTitle} />
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- página ---------- */

export function Portfolio({ c }: { c: Content }) {
  const isEs = c.locale === "es";
  const otherHref = isEs ? "/en/" : "/";
  const otherLang = isEs ? "en" : "es";
  const cvHref = isEs ? LINKS.cvEs : LINKS.cvEn;
  const ui = c.ui;
  const nav = [
    ["projects", ui.nav.projects],
    ["research", ui.nav.research],
    ["experience", ui.nav.experience],
    ["skills", ui.nav.skills],
    ["contact", ui.nav.contact],
  ] as const;
  const navItems = nav.map(([id, label]) => ({ id, label }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gabriel Durán",
    jobTitle: c.hero.role,
    url: SITE_URL + (isEs ? "/" : "/en/"),
    email: `mailto:${LINKS.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Pontificia Universidad Católica del Perú" },
    sameAs: [LINKS.github, LINKS.linkedin],
    knowsAbout: ["Large language models", "AI agents", "Retrieval-augmented generation", "Machine Learning", "Deep Learning", "Medical imaging"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-3 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.skip}
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex min-h-11 items-center gap-2.5" aria-label="Gabriel Durán">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-md bg-ink font-mono text-xs font-medium text-bg">
              GD
            </span>
            <span className="hidden font-mono text-sm text-muted sm:inline">gabriel durán</span>
          </a>
          <nav aria-label={isEs ? "Secciones" : "Sections"} className="hidden md:block">
            <NavLinks items={navItems} variant="desktop" />
          </nav>
          <div className="flex items-center gap-2">
            <LangSwitch href={otherHref} hrefLang={otherLang} label={ui.langSwitch.label} target={ui.langSwitch.target} />
            <ThemeToggle label={ui.themeToggle} />
          </div>
        </div>
        <nav aria-label={isEs ? "Secciones" : "Sections"} className="border-t border-line md:hidden">
          <NavLinks items={navItems} variant="mobile" />
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ---------- Hero ---------- */}
        <section id="top" aria-labelledby="hero-title" className="relative py-10 sm:py-14 lg:py-16">
          <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-x-[-50vw] inset-y-0 -z-10" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {c.hero.eyebrow}
              </p>
              <h1 id="hero-title" className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
                Gabriel Durán
              </h1>
              <p className="mt-3 font-mono text-lg text-accent sm:text-xl">{c.hero.role}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{c.hero.value}</p>
              <ul className="mt-7 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
                {c.hero.proof.map((p) => (
                  <li key={p.label} className="bg-surface">
                    <a href={p.href} className="block h-full px-3 py-3 transition-colors hover:bg-bg sm:px-4">
                      <span className="block font-mono text-lg text-ink sm:text-xl">{p.value}</span>
                      <span className="mt-1 block text-xs leading-snug text-muted">{p.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-faint">
                {c.hero.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
                >
                  {c.hero.ctaPrimary}
                </a>
                <a
                  href={cvHref}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-line bg-surface px-5 text-sm font-medium transition-colors hover:border-accent"
                >
                  {c.hero.ctaCv}
                  <span className="font-mono text-xs text-faint">PDF</span>
                </a>
                <span className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-1 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                  GitHub
                </a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-1 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <AgentTrace {...c.hero.trace} />
            </div>
          </div>
        </section>

        {/* ---------- Proyectos ---------- */}
        <Section id="projects" index="01" title={c.projects.title} intro={c.projects.intro}>
          <div className="space-y-12">
            <div className="space-y-6">
              {sortProjects(c.projects.items.filter((p) => p.featured)).map((p) => (
                <article
                  key={p.id}
                  aria-labelledby={`${p.id}-t`}
                  className="grid gap-5 rounded-lg border border-line bg-surface p-4 sm:p-6 md:grid-cols-[0.9fr_1fr] md:gap-7"
                >
                  {p.image ? (
                    <figure>
                      <Image
                        src={p.image.src}
                        width={p.image.width}
                        height={p.image.height}
                        alt={p.image.alt}
                        className="h-auto w-full rounded-md border border-line"
                      />
                      <figcaption className="mt-2 text-xs text-faint">{p.image.caption}</figcaption>
                    </figure>
                  ) : (
                    <div className="max-md:hidden">
                      <ToolsFigure {...c.projects.toolsFigure} />
                    </div>
                  )}
                  <div className="flex min-w-0 flex-col">
                    <p className="font-mono text-xs tracking-wide text-muted uppercase">{p.kind}</p>
                    <h3 id={`${p.id}-t`} className="mt-2 text-xl font-semibold tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink/90">{p.summary}</p>
                    {p.highlight && <p className="mt-3 text-sm leading-relaxed font-semibold text-ink">{p.highlight}</p>}
                    <div className="mt-4">
                      <Chips items={p.stack.slice(0, 5)} label={ui.stack} />
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {[...visibleLinks(p.links)]
                        .sort((a, b) => Number(!!b.primary) - Number(!!a.primary))
                        .map((l) => (
                          <ButtonLink key={l.label} link={l} />
                        ))}
                    </div>
                    <Details label={ui.details}>
                      <ProjectFields p={p} ui={ui} />
                    </Details>
                  </div>
                </article>
              ))}
            </div>

            <CompactList
              title={ui.projectGroups.ai}
              items={sortProjects(c.projects.items.filter((p) => p.group === "ai" && !p.featured))}
              ui={ui}
            />
            <CompactList
              title={ui.projectGroups.software}
              items={sortProjects(c.projects.items.filter((p) => p.group === "software"))}
              ui={ui}
            />
          </div>
        </Section>

        {/* ---------- Investigación ---------- */}
        <Section id="research" index="02" title={c.research.title} intro={c.research.intro}>
          <div className="space-y-6">
            {c.research.items.map((r) => (
              <article key={r.id} aria-labelledby={`${r.id}-t`} className="rounded-lg border border-line bg-surface p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span className="rounded-sm border border-line px-2 py-0.5 text-muted">{r.tag}</span>
                  <span className="text-faint">{r.period}</span>
                </div>
                <h3 id={`${r.id}-t`} className="mt-3 text-xl font-semibold tracking-tight">
                  {r.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{r.lab}</p>

                <MetricsGrid metrics={r.metrics} note={r.metricsNote} label={ui.metrics} pendingTitle={ui.pendingTitle} />

                <div className="mt-5 gap-8 lg:flex">
                  <div className="flex-1">
                    <p className="max-w-prose leading-relaxed text-ink/90">{r.summary}</p>
                    <div className="mt-4">
                      <Chips items={r.stack} label={ui.stack} />
                    </div>
                  </div>
                  {r.metrics.length > 0 && (
                    <UltrasoundFigure caption={c.research.figureCaption} className="hidden w-56 shrink-0 lg:block" />
                  )}
                </div>

                <Details label={ui.details}>
                  <dl className="space-y-4">
                    <Field label={ui.problem}>{r.problem}</Field>
                    <Field label={ui.approach}>{r.approach}</Field>
                    <Field label={ui.models}>
                      <ul className="flex flex-wrap gap-1.5">
                        {r.models.map((m) => (
                          <li key={m} className="rounded-sm border border-line px-2 py-0.5 font-mono text-xs text-muted">
                            <Txt title={ui.pendingTitle}>{m}</Txt>
                          </li>
                        ))}
                      </ul>
                    </Field>
                    <Field label={ui.impact}>{r.impact}</Field>
                  </dl>
                </Details>

                <LinkRow links={r.links} pendingTitle={ui.pendingTitle} />
              </article>
            ))}
          </div>
        </Section>

        {/* ---------- Sobre mí ---------- */}
        <Section id="about" index="03" title={c.about.title}>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
            {c.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        {/* ---------- Experiencia ---------- */}
        <Section id="experience" index="04" title={c.experience.title}>
          <ol className="space-y-10">
            {c.experience.jobs.map((j) => (
              <li key={j.org} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <p className="font-mono text-xs leading-6 text-faint">{j.period}</p>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {j.role} <span className="font-normal text-muted">· {j.org}</span>
                  </h3>
                  <p className="text-sm text-faint">{j.place}</p>
                  <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed">
                    {j.bullets.map((b) => (
                      <li key={b} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2 before:bg-faint">
                        {b}
                      </li>
                    ))}
                  </ul>
                  {j.note && (
                    <p className="mt-3 inline-flex items-center gap-2 rounded-sm bg-bg px-2 py-1 font-mono text-xs text-muted ring-1 ring-line">
                      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <rect x="3" y="7" width="10" height="7" rx="1.5" />
                        <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                      </svg>
                      {j.note}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-lg border border-line bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs tracking-widest text-faint uppercase">{ui.education}</h3>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold">{c.experience.education.degree}</p>
              <p className="font-mono text-xs text-faint">{c.experience.education.period}</p>
            </div>
            <p className="text-sm text-muted">{c.experience.education.school}</p>
            <ul className="mt-3 space-y-1 text-sm leading-relaxed">
              {c.experience.education.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </Section>

        {/* ---------- Habilidades ---------- */}
        <Section id="skills" index="05" title={c.skills.title}>
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 sm:gap-y-8">
            {c.skills.groups.map((g) => (
              <div key={g.name}>
                <dt className="font-mono text-xs tracking-widest text-faint uppercase">{g.name}</dt>
                <dd className="mt-1.5 sm:mt-3">
                  <ul className="flex flex-wrap gap-x-1.5 gap-y-1 sm:gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="text-sm max-sm:not-last:after:text-faint max-sm:not-last:after:content-['_·'] sm:rounded-md sm:border sm:border-line sm:bg-surface sm:px-2.5 sm:py-1"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ---------- Certificaciones y actividades ---------- */}
        <Section id="credentials" index="06" title={c.credentials.title}>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs tracking-widest text-faint uppercase">{c.credentials.certsTitle}</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {c.credentials.certs.map((cert) => (
                  <li key={cert.name} className="py-3">
                    <p className="font-medium">{cert.name}</p>
                    {SHOW_PENDING ? (
                      <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-muted">
                        {cert.issuer === PENDING ? <PendingChip title={ui.pendingTitle} /> : cert.issuer}
                        <span aria-hidden="true">·</span>
                        <OutLink link={{ label: isEs ? "Credencial" : "Credential", href: cert.href }} pendingTitle={ui.pendingTitle} />
                      </p>
                    ) : (
                      (visibleText(cert.issuer) || cert.href) && (
                        <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-muted">
                          {visibleText(cert.issuer) && cert.issuer}
                          {visibleText(cert.issuer) && cert.href && <span aria-hidden="true">·</span>}
                          {cert.href && (
                            <OutLink link={{ label: isEs ? "Credencial" : "Credential", href: cert.href }} pendingTitle={ui.pendingTitle} />
                          )}
                        </p>
                      )
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-widest text-faint uppercase">{c.credentials.activitiesTitle}</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {c.credentials.activities.map((a) => (
                  <li key={a.name} className="grid grid-cols-[3.5rem_1fr] gap-3 py-3">
                    <span className="font-mono text-xs leading-6 text-faint">{a.year}</span>
                    <p>
                      <span className={a.role !== "Asistente" && a.role !== "Attendee" ? "font-semibold text-ink" : "text-muted"}>
                        {a.role}
                      </span>{" "}
                      · {a.name}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* ---------- Contacto ---------- */}
        <Section id="contact" index="07" title={c.contact.title}>
          <p className="max-w-xl text-lg leading-relaxed">{c.contact.text}</p>
          <a
            href={`mailto:${LINKS.email}`}
            className="mt-4 inline-flex min-h-11 items-center font-mono text-lg break-all text-accent underline decoration-accent/30 underline-offset-8 hover:decoration-accent sm:text-2xl"
          >
            {LINKS.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={cvHref}
              download
              className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              {c.contact.cv}
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line bg-surface px-5 text-sm font-medium hover:border-accent">
              LinkedIn <Arrow />
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line bg-surface px-5 text-sm font-medium hover:border-accent">
              GitHub <Arrow />
            </a>
          </div>
          {visibleLinks([c.contact.cvOther]).length > 0 && (
            <p className="mt-4">
              <OutLink link={c.contact.cvOther} pendingTitle={ui.pendingTitle} />
            </p>
          )}
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 font-mono text-xs text-faint sm:px-6">
          <p>© 2026 Gabriel Durán</p>
          <p>{ui.footer}</p>
        </div>
      </footer>
    </>
  );
}
