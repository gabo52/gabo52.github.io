import type { TraceStep } from "@/content/types";

/** Conversación de la portada: mensajes del cliente y del bot, con la herramienta que interviene entre ellos. */
export function AgentTrace({ title, steps, caption }: { title: string; steps: TraceStep[]; caption: string }) {
  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <p className="border-b border-line px-4 py-3 font-mono text-xs text-muted">{title}</p>
        <ol className="flex flex-col gap-3 p-4 sm:p-5">
          {steps.map((s, i) => {
            // En celular se muestran los tres primeros pasos para no alargar la portada.
            const extra = i > 2 ? "max-sm:hidden" : "";
            if (s.kind === "tool") {
              return (
                <li key={s.text} className={`flex flex-wrap items-center gap-x-2 gap-y-1 border-l-2 border-accent pl-3 text-xs text-muted ${extra}`}>
                  <code className="rounded-sm bg-accent-soft px-1.5 py-0.5 font-mono text-accent">{s.tool}</code>
                  {s.text}
                </li>
              );
            }
            const user = s.kind === "user";
            return (
              <li
                key={s.text}
                className={`${extra} max-w-[88%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                  user ? "self-end bg-ink text-bg" : "self-start border border-line bg-bg text-ink"
                }`}
              >
                {s.text}
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-faint">{caption}</figcaption>
    </figure>
  );
}

/** Esquema de las herramientas del agente y a dónde llega cada una. */
export function ToolsFigure({ title, rows, note }: { title: string; rows: { tool: string; to: string }[]; note: string }) {
  return (
    <figure className="flex h-full flex-col">
      <div className="flex flex-1 flex-col justify-center gap-4 rounded-md border border-line bg-bg p-4 sm:p-5">
        <p className="text-sm font-semibold">{title}</p>
        <ul className="divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <li key={r.tool} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5">
              <code className="font-mono text-xs text-accent">{r.tool}</code>
              <span className="text-xs text-muted">{r.to}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-faint">{note}</figcaption>
    </figure>
  );
}
