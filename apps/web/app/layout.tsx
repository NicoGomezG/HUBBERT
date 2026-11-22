import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Bot de Discord gratis hecho en Chile`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "bot de discord",
    "bot discord en español",
    "bot discord chile",
    "bot de cumpleaños discord",
    "embeds discord",
    "mensajes de bienvenida discord",
    "roles por reacción",
    "tickets discord",
    "recordatorios discord",
    "panel web discord",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: SITE_NAME,
    url: "/",
    title: `${SITE_NAME} · Bot de Discord gratis hecho en Chile`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · Bot de Discord gratis hecho en Chile`,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
