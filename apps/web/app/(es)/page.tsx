import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { localizedAlternates } from "@/components/RootDocument";

export const metadata: Metadata = {
  alternates: localizedAlternates("es"),
};

export default function Home() {
  return <HomePage locale="es" />;
}
