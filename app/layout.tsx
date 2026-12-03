import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteName = "Clínica Camila Samara";
const siteUrl = "https://clinicacamilasamara.vercel.app";

const title = "Clínica de Estética em Santo Antônio, BH | Camila Samara";

const description =
  "Clínica de estética e spa no bairro Santo Antônio, em Belo Horizonte. Conheça os cuidados corporais, faciais e experiências de bem-estar da Camila Samara e agende pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: title,
    template: "%s | Camila Samara",
  },

  description,
  applicationName: siteName,

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    title,
    description,
    images: [
      {
        url: "/og/og-home.webp",
        width: 1200,
        height: 630,
        alt: "Clínica Camila Samara, estética e bem-estar em Santo Antônio, Belo Horizonte",
      },
    ],
  },

  twitter: {
    card: "summary",
    title,
    description,
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>
        {" "}
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
