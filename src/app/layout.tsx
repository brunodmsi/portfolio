import type { Metadata } from "next";
import localFont from "next/font/local";
import { CompanyLanguage } from "@/components/company/language";
import "./globals.css";

const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2",
  variable: "--font-archivo",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

const title = "De Masi Software — Desenvolvimento de software sob medida";
const description = "Produtos digitais, integrações e automação de processos. Conheça a De Masi Software, de Belém, Pará, e a trajetória profissional de seu fundador.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://www.demasi.dev"),
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "De Masi Software",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body
        className={`${archivo.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <CompanyLanguage>{children}</CompanyLanguage>
      </body>
    </html>
  );
}
