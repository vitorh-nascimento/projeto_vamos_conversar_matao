import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://vamosconversarmatao.org"
  ),
  title: "Vamos Conversar? | Matão - SP (Política, História e Cultura)",
  description:
    "Iniciativa comunitária autônoma em Matão - SP. Um espaço aberto para pensar a nossa cidade, ler clássicos, ocupar praças e entender a Câmara de Vereadores em linguagem didática.",
  keywords: [
    "Vamos Conversar",
    "Matão",
    "Matão SP",
    "Câmara Municipal de Matão",
    "Clube do Livro Matão",
    "Casa Pipa",
    "Juventude Matão",
    "Política Local",
    "Cidadania",
  ],
  authors: [{ name: "Coletivo Comunitário Vamos Conversar?" }],
  openGraph: {
    title: "Vamos Conversar? | Política, História e Cultura em Matão-SP",
    description:
      "Acompanhe as votações da Câmara Municipal, o Clube de Leitura na Casa Pipa e torneios de Free Fire com debates da juventude.",
    url: "https://vamosconversarmatao.org",
    siteName: "Vamos Conversar? - Matão-SP",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/mockup-reference.jpg",
        width: 1200,
        height: 630,
        alt: "Vamos Conversar? Matão-SP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vamos Conversar? | Matão-SP",
    description:
      "Política, História e Cultura descomplicadas para a juventude e moradores de Matão.",
    images: ["/images/mockup-reference.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${inter.variable} ${oswald.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#0A0A0A] text-[#F4F4F5] font-sans antialiased selection:bg-manifesto selection:text-white">
        {children}
      </body>
    </html>
  );
}
