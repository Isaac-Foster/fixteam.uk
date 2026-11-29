import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { I18nProvider } from "@/lib/i18n";

// Archivo é variável em peso e largura: a versão larga vira o título, a normal o texto corrido.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const description =
  "Robôs (RPA), sites e sistemas web para empresas que perdem horas com tarefas manuais.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixteam.uk"),
  title: "FixTeam – Automação, sites e sistemas web",
  description,
  openGraph: {
    title: "FixTeam",
    description,
    url: "https://fixteam.uk/",
    siteName: "FixTeam",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FixTeam",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e2a30",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>
        <I18nProvider>{children}</I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
