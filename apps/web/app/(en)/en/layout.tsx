import { buildRootMetadata, RootDocument } from "@/components/RootDocument";

// Root layout en inglés: sólo las páginas públicas (/en y /en/login).
export const metadata = buildRootMetadata("en");

export default function EnglishRootLayout({ children }: LayoutProps<"/en">) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
