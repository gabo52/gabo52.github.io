import { Fragment } from "react";
import { SHOW_PENDING, withoutPending } from "@/lib/site";

const PENDING_RE = /(\[PENDIENTE[^\]]*\])/;
const IS_PENDING = /^\[PENDIENTE[^\]]*\]$/;

export function PendingChip({ text = "[PENDIENTE]", title }: { text?: string; title?: string }) {
  if (!SHOW_PENDING) return null;
  return (
    <span
      title={title}
      className="inline-block rounded-sm border border-dashed border-pending px-1.5 py-px font-mono text-[0.78em] text-pending"
    >
      {text}
    </span>
  );
}

/** Texto que puede contener marcas [PENDIENTE…]: las resalta o las quita según SHOW_PENDING. */
export function Txt({ children, title }: { children: string; title?: string }) {
  if (!SHOW_PENDING) return <>{withoutPending(children)}</>;
  const parts = children.split(PENDING_RE);
  return (
    <>
      {parts.map((part, i) =>
        IS_PENDING.test(part) ? (
          <PendingChip key={i} text={part} title={title} />
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
