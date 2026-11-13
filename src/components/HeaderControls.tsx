"use client";

import type { MouseEvent } from "react";

/** Botón de tema: el ícono se intercambia por CSS según la clase .dark del <html>. */
export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* almacenamiento bloqueado: el cambio vale solo para esta visita */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-ink"
    >
      <svg className="theme-icon-moon size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
      </svg>
      <svg className="theme-icon-sun size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
      </svg>
    </button>
  );
}

/** Cambia de idioma conservando la sección en la que estás (#hash). */
export function LangSwitch({
  href,
  hrefLang,
  label,
  target,
}: {
  href: string;
  hrefLang: string;
  label: string;
  target: string;
}) {
  function keepSection(e: MouseEvent<HTMLAnchorElement>) {
    try {
      localStorage.setItem("lang", hrefLang);
    } catch {
      /* sin almacenamiento */
    }
    if (window.location.hash) {
      e.preventDefault();
      window.location.href = href + window.location.hash;
    }
  }

  return (
    <a
      href={href}
      hrefLang={hrefLang}
      lang={hrefLang}
      onClick={keepSection}
      aria-label={label}
      title={label}
      className="grid h-9 min-w-9 place-items-center rounded-md border border-line px-2 font-mono text-xs tracking-wider text-muted transition-colors hover:border-accent hover:text-ink"
    >
      {target}
    </a>
  );
}
