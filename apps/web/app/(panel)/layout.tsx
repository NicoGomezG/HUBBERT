import type { Metadata } from "next";
import { LocaleProvider } from "@/components/LocaleProvider";
import { buildRootMetadata, RootDocument } from "@/components/RootDocument";
import { getLocale } from "@/lib/locale";

// Root layout del panel (/servers): el idioma viene de la cookie, no de la URL.
export async function generateMetadata(): Promise<Metadata> {
  return buildRootMetadata(await getLocale());
}

export default async function PanelRootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <RootDocument locale={locale}>
      <LocaleProvider locale={locale}>{children}</LocaleProvider>
    </RootDocument>
  );
}
