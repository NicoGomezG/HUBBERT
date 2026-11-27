import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { localizedAlternates } from "@/components/RootDocument";

export const metadata: Metadata = {
  alternates: localizedAlternates("en"),
};

export default function EnglishHome() {
  return <HomePage locale="en" />;
}
