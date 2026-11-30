import type { Metadata, Viewport } from "next";
import { content, links, type Locale } from "@/content/site";

export const SITE_URL = "https://rayloria.github.io";

export const viewport: Viewport = {
  themeColor: "#04070d",
  width: "device-width",
  initialScale: 1,
};

export function buildMetadata(locale: Locale): Metadata {
  const c = content[locale].meta;
  const path = locale === "en" ? "/" : "/es/";
  return {
    metadataBase: new URL(SITE_URL),
    title: c.title,
    description: c.description,
    alternates: {
      canonical: path,
      languages: { en: "/", es: "/es/", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: path,
      title: c.title,
      description: c.description,
      siteName: "Ray Loria",
      locale: locale === "en" ? "en_US" : "es_CR",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: c.title }],
    },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: ["/og.png"] },
    icons: { icon: "/favicon.svg" },
  };
}

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ray Loria",
    url: SITE_URL,
    image: `${SITE_URL}/ray.jpg`,
    jobTitle: locale === "en" ? "Full Stack & AI Developer" : "Desarrollador Full Stack e IA",
    worksFor: { "@type": "Organization", name: "Pura Technologies", url: links.pura },
    address: { "@type": "PostalAddress", addressLocality: "San José", addressCountry: "CR" },
    sameAs: [links.linkedin, links.upwork, links.github],
    knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "n8n", "AI agents", "WhatsApp automation"],
  };
}
