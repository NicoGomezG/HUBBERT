import { buildRootMetadata, RootDocument } from "@/components/RootDocument";

// Root layout en español: home y login. El panel (/servers) tiene su propio root layout en (panel).
export const metadata = buildRootMetadata("es");

export default function SpanishRootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
