import type { MetadataRoute } from "next";
import { LOCALES, localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** URL absoluta de una ruta pública en cada idioma (para `alternates.languages`). */
function languages(path: string) {
  return Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${localePath(l, path)}`.replace(/\/$/, "")]));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) => [
    {
      url: `${SITE_URL}${localePath(locale)}`.replace(/\/$/, ""),
      changeFrequency: "weekly" as const,
      priority: locale === "es" ? 1 : 0.9,
      alternates: { languages: languages("/") },
    },
    {
      url: `${SITE_URL}${localePath(locale, "/login")}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: { languages: languages("/login") },
    },
  ]);
}
