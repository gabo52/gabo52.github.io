export type Locale = "es" | "en";

/** href null = enlace que falta: se muestra como [PENDIENTE]. */
export type LinkItem = { label: string; href: string | null; primary?: boolean };

/** Un paso de la conversación de la portada: mensaje, o herramienta que interviene. */
export type TraceStep = { kind: "user" | "bot" | "tool"; text: string; tool?: string };

export type Metric = { label: string; value: string };

export type Research = {
  id: string;
  tag: string;
  title: string;
  period: string;
  lab: string;
  /** Una o dos frases que se leen sin abrir los detalles. */
  summary: string;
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
  /** Se muestra en grande, con imagen o esquema. */
  featured?: boolean;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  kind: string;
  title: string;
  /** Una línea que se lee sin abrir los detalles. */
  summary: string;
  /** Dato clave visible: resultado (IA) o rol breve (software). */
  highlight?: string;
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
    details: string;
    projectGroups: Record<ProjectGroup, string>;
    pendingTitle: string;
    footer: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    value: string;
    facts: string[];
    /** Cifras clave que se leen en los primeros segundos; cada una lleva a su sección. */
    proof: { value: string; label: string; href: string }[];
    ctaPrimary: string;
    ctaCv: string;
    trace: { title: string; steps: TraceStep[]; caption: string };
  };
  about: { title: string; paragraphs: string[] };
  research: { title: string; intro: string; figureCaption: string; items: Research[] };
  projects: {
    title: string;
    intro: string;
    /** Esquema de las herramientas del asistente de ventas. */
    toolsFigure: { title: string; rows: { tool: string; to: string }[]; note: string };
    items: Project[];
  };
  experience: {
    title: string;
    jobs: Job[];
    education: { school: string; degree: string; period: string; details: string[] };
  };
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
