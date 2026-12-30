import type { Metadata } from "next";
import { site } from "@/lib/site";

const host = process.env.SITE_HOST || process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";

// Next replaces openGraph as a whole per page, so every page has to give the full set.
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "id_ID",
      type: "website",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `Logo ${site.name}` }],
    },
  };
}
