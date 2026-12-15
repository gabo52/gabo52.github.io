export type Locale = "es" | "en";

/** href null = enlace que falta: se muestra como [PENDIENTE]. */
export type LinkItem = { label: string; href: string | null };

export type Metric = { label: string; value: string };

export type Research = {
  id: string;
  tag: string;
  title: string;
  period: string;
  lab: string;
  problem: string;
  approach: string;
  models: string[];
  metrics: Metric[];
  /** Contexto de las métricas: modelo, partición de prueba, etc. */
  metricsNote?: string;
  impact: string;
  stack: string[];
  links: LinkItem[];
};

export type ProjectGroup = "ai" | "software";

export type Project = {
  id: string;
  group: ProjectGroup;
  kind: string;
  title: string;
  problem: string;
  solution: string;
  stack: string[];
  role: string;
  result: string;
  links: LinkItem[];
};

export type Job = {
  org: string;
  role: string;
  period: string;
  place: string;
  bullets: string[];
  note?: string;
};

export type Content = {
  locale: Locale;
  meta: { title: string; description: string; ogAlt: string };
  ui: {
    skip: string;
    nav: { research: string; projects: string; experience: string; skills: string; contact: string };
    langSwitch: { label: string; target: string };
    themeToggle: string;
    problem: string;
    approach: string;
    models: string;
    metrics: string;
    impact: string;
    solution: string;
    stack: string;
    role: string;
    result: string;
    education: string;
    moreOnGithub: string;
    projectGroups: Record<ProjectGroup, string>;
    pendingTitle: string;
    footer: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    value: string;
    facts: string[];
    ctaPrimary: string;
    ctaCv: string;
    figureCaption: string;
  };
  about: { title: string; paragraphs: string[] };
  research: { title: string; intro: string; items: Research[] };
  projects: { title: string; intro: string; items: Project[] };
  experience: {
    title: string;
    jobs: Job[];
    education: { school: string; degree: string; period: string; details: string[] };
  };
  more: { name: string; href: string; lang: string; desc: string }[];
  skills: { title: string; groups: { name: string; items: string[] }[] };
  credentials: {
    title: string;
    certsTitle: string;
    certs: { name: string; issuer: string; href: string | null }[];
    activitiesTitle: string;
    activities: { role: string; name: string; year: string }[];
  };
  contact: {
    title: string;
    text: string;
    email: string;
    cv: string;
    cvOther: LinkItem;
  };
};
