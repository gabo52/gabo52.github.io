"use client";

import { useEffect, useState, type MouseEvent } from "react";

type NavItem = { id: string; label: string };

/**
 * Enlaces de sección que marcan cuál estás leyendo (aria-current).
 * desktop: fila en la cabecera; mobile: fila desplazable bajo la cabecera.
 */
export function NavLinks({ items, variant }: { items: NavItem[]; variant: "desktop" | "mobile" }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      // Una franja en el medio de la pantalla decide qué sección está activa.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  if (variant === "mobile") {
    return (
      <ul className="flex gap-1 overflow-x-auto px-3 py-1 text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-h-11 items-center rounded-md px-3 transition-colors ${
                  isActive ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-6 text-sm">
      {items.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={isActive ? "location" : undefined}
              className={`relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-accent after:transition-opacity ${
                isActive ? "text-ink after:opacity-100" : "text-muted after:opacity-0 hover:text-ink"
              }`}
            >
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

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
      className="grid size-11 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-ink"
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
      className="grid h-11 min-w-11 place-items-center rounded-md border border-line px-2 font-mono text-xs tracking-wider text-muted transition-colors hover:border-accent hover:text-ink"
    >
      {target}
    </a>
  );
}
