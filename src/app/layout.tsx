import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://advogado.konnexy.com.br"),
  title: { default: "Modelo de site para advocacia | Calixto", template: "%s | Modelo Calixto" },
  description: "Demonstração Konnexy de site institucional para advocacia, com áreas de atuação e navegação ilustrativas. Não oferece serviços jurídicos.",
  robots: { index: false, follow: true },
  openGraph: { title: "Calixto — Modelo de site para advocacia", description: "Demonstração de layout; não é um escritório de advocacia.", locale: "pt_BR", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
