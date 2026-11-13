import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { en } from "@/content/en";
import { buildMetadata } from "@/lib/seo";
import "../../globals.css";

export const metadata = buildMetadata(en);
export { viewport } from "@/lib/seo";

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
