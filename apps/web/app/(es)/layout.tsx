import { buildRootMetadata, RootDocument } from "@/components/RootDocument";

// Root layout en español: cubre la home, el login y todo el panel (/servers).
export const metadata = buildRootMetadata("es");

export default function SpanishRootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
