import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { es } from "@/content/es";
import { buildMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata = buildMetadata(es);
export { viewport } from "@/lib/seo";

export default function SpanishRootLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
