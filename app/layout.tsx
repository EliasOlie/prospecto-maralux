import type React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _inter = Inter({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Maralux Tintas - Qualidade e Cor para Seus Projetos",
  description:
    "A Maralux é especialista em tintas de alta qualidade para projetos residenciais e comerciais. Transforme seus espaços com nossas soluções em cores vibrantes e duradouras.",
  keywords:
    "tintas, pintura, cores, Maralux, tintas residenciais, tintas comerciais, pintura profissional",
  authors: [{ name: "Maralux Tintas" }],
  creator: "Maralux Tintas",
  publisher: "Maralux Tintas",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://maralux.com.br",
    title: "Maralux Tintas - Qualidade e Cor para Seus Projetos",
    description:
      "A Maralux é especialista em tintas de alta qualidade para projetos residenciais e comerciais.",
    siteName: "Maralux Tintas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maralux Tintas - Qualidade e Cor para Seus Projetos",
    description:
      "A Maralux é especialista em tintas de alta qualidade para projetos residenciais e comerciais.",
  },
  generator: "@EliasOlie.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="canonical" href="https://maralux.com.br" />
        <meta name="geo.region" content="BR" />
        <meta name="geo.placename" content="Brasil" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
