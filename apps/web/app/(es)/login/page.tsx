import type { Metadata } from "next";
import { LoginCard } from "@/components/LoginCard";
import { localizedAlternates } from "@/components/RootDocument";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDictionary("es").login.title,
  alternates: localizedAlternates("es", "/login"),
};

export default function LoginPage() {
  return <LoginCard locale="es" />;
}
