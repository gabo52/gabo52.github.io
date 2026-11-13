import type { Metadata, Viewport } from "next";
import type { Content } from "@/content/types";
import { SITE_URL } from "./site";

export function buildMetadata(c: Content): Metadata {
  const isEs = c.locale === "es";
  const path = isEs ? "/" : "/en/";
  const image = { url: `/og/og-${c.locale}.png`, width: 1200, height: 630, alt: c.meta.ogAlt };

  return {
    metadataBase: new URL(SITE_URL),
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: "Gabriel Durán", url: SITE_URL }],
    alternates: {
      canonical: path,
      languages: { es: "/", en: "/en/", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      firstName: "Gabriel",
      lastName: "Durán",
      url: path,
      siteName: "Gabriel Durán",
      title: c.meta.title,
      description: c.meta.description,
      locale: isEs ? "es_PE" : "en_US",
      alternateLocale: isEs ? ["en_US"] : ["es_PE"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.title,
      description: c.meta.description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f11" },
  ],
};
