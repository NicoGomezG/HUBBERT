import type { Metadata } from "next";
import { LoginCard } from "@/components/LoginCard";
import { localizedAlternates } from "@/components/RootDocument";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDictionary("en").login.title,
  alternates: localizedAlternates("en", "/login"),
};

export default function EnglishLoginPage() {
  return <LoginCard locale="en" />;
}
